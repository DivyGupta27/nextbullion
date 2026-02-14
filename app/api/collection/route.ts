import { connectDB } from "@/lib/db";
import Collection from "@/lib/models/collection";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const { title,image,slug } = body;
    // console.log("Received collection data:", { title,image });
    if (!title || !image || !slug) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const collection = await Collection.create({
      title,
      image,
      slug
    });

    return NextResponse.json(
      { message: "Collection created successfully", collection },
      { status: 201 }
    );
  } catch (error) {
    console.error("Product creation error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}


export async function GET() {
  try {
    await connectDB();

    const collections = await Collection.find().lean().sort({ createdAt: -1 });

    return NextResponse.json({
      collections,
    });
  } catch (error) {
    console.log("Collection GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch collections" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();
    const deletedCollection = await Collection.findByIdAndDelete(id);

    if (!deletedCollection) {
      return NextResponse.json(
        { message: "Collection not found" },
        { status: 404 }
      );
    }   

    return NextResponse.json({
      message: "Collection deleted successfully",
    });
  } catch (error) {
    console.log("Collection DELETE Error:", error);

    return NextResponse.json(
      { message: "Failed to delete collection" },
      { status: 500 }
    );
  }
}
export async function PUT(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { id, title, image, slug } = body;

    if (!id) {
      return NextResponse.json(
        { message: "Collection id is required" },
        { status: 400 }
      );
    }

    if (!title) {
      return NextResponse.json(
        { message: "Title is required" },
        { status: 400 }
      );
    }
    if (!slug) {
      return NextResponse.json(
        { message: "Slug is required" },
        { status: 400 }
      );
    }

    // Build update object dynamically
    const updateData: { title: string; image?: string; slug: string } = {
      title,
      slug
    };

    // Only update image if provided
    if (image) {
      updateData.image = image;
    }

    const updatedCollection = await Collection.findByIdAndUpdate(
      id,
      updateData,
      { new: true } // return updated document
    );

    if (!updatedCollection) {
      return NextResponse.json(
        { message: "Collection not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Collection updated successfully",
        collection: updatedCollection,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT Error:", error);
    return NextResponse.json(
      { message: "Server error while updating collection" },
      { status: 500 }
    );
  }
}