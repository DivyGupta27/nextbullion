import { connectDB } from "@/lib/db";
import Product from "@/lib/models/product";
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();

    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    // Helper to extract public_id from a Cloudinary URL
    const extractPublicId = (url: string) => {
      try {
        // Use split to get part after 'upload/'
        const afterUpload = url.split('/upload/')[1] || url;

        // Split into segments and remove version segment if present
        const parts = afterUpload.split('/');
        if (parts.length && /^v\d+$/.test(parts[0])) parts.shift();

        // Join remaining segments and strip file extension
        const joined = parts.join('/');
        const dotIndex = joined.lastIndexOf('.');
        return dotIndex > -1 ? joined.substring(0, dotIndex) : joined;
      } catch (err) {
        return null;
      }
    };

    const images: string[] = product.images || [];

    // Attempt to delete each image from Cloudinary (best-effort)
    const deletePromises = images.map((img) => {
      const publicId = extractPublicId(img);
      if (!publicId) return Promise.resolve({ ok: false, img, reason: 'no-public-id' });
      return cloudinary.uploader.destroy(publicId, { resource_type: 'image' })
        .then((res) => ({ ok: true, img, res }))
        .catch((err) => ({ ok: false, img, err }));
    });

    const results = await Promise.all(deletePromises);

    // log failures for debugging
    const failed = results.filter((r) => !(r as any).ok);
    if (failed.length) console.warn('Cloudinary delete failures:', failed);

    // Now remove product from DB
    await Product.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Product deleted successfully', cloudinaryResults: results });
  } catch (error) {
    console.log("Product DELETE Error:", error);

    return NextResponse.json({ message: "Failed to delete product" }, { status: 500 });
  }
}