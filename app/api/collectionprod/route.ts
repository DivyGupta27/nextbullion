// Next.js App Router API (app/api/collectionprod/route.ts or similar)
import { connectDB } from "@/lib/db";
import Collection from "@/lib/models/collection";
import Product from "@/lib/models/product";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    const minPrice = searchParams.get("min");
    const maxPrice = searchParams.get("max");

    // If slug === 'all' we return all products (subject to filters), otherwise try to resolve the collection
    let collection: any = null;
    if (slug && slug.toLowerCase() !== "all") {
      collection = await Collection.findOne({ slug }).lean();
      if (!collection) return NextResponse.json({ message: "Collection not found" }, { status: 404 });
    }

    const filter: any = {
      isActive: true,
    };

    if (collection) {
      filter.category = collection._id;
    }

    // Build wap $elemMatch combining weight and/or price conditions
    const weightParams = searchParams.getAll("weights");
    const wapMatch: any = {};

    if (weightParams && weightParams.length > 0) {
      const weights = weightParams.flatMap((p) => p.split(",").map((w) => w.trim())).filter(Boolean);
      if (weights.length > 0) {
        wapMatch.weight = { $in: weights };
      }
    }

    // If either min or max is provided, validate and build price condition
    if (minPrice || maxPrice) {
      const priceCond: any = {};

      if (minPrice) {
        const min = Number(minPrice);
        if (Number.isNaN(min)) {
          return NextResponse.json({ message: "Invalid min price" }, { status: 400 });
        }
        priceCond.$gte = min;
      }

      if (maxPrice) {
        const max = Number(maxPrice);
        if (Number.isNaN(max)) {
          return NextResponse.json({ message: "Invalid max price" }, { status: 400 });
        }
        priceCond.$lte = max;
      }

      wapMatch.price = priceCond;
    }

    if (Object.keys(wapMatch).length > 0) {
      filter.wap = { $elemMatch: wapMatch };
    }

    console.log("Final product filter:", JSON.stringify(filter));
    const products = await Product.find(filter).lean();

    return NextResponse.json({ collection, products });
  } catch (err) {
    console.error("Collection GET Error:", err);
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 });
  }
}
