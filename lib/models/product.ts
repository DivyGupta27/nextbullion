import mongoose, { Schema, Document, models, model, Types } from "mongoose";

interface IWeightPrice {
  weight: string;
  price: number;
}

export interface IProduct extends Document {
  title: string;
  slug: string;
  category: Types.ObjectId;
  description: string;
  images: string[];
  isActive: boolean;
  wap: IWeightPrice[];
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Collection",
      required: true,
    },
    description: { type: String, required: true },
    images: {
      type: [String],
      required: true,
    },
    isActive: { type: Boolean, default: true },
    wap: [
      {
        weight: { type: String, required: true },
        price: { type: Number, required: true },
      },
  ]
  },
  { timestamps: true }
);

const Product = models.Product || model<IProduct>("Product", ProductSchema);

export default Product;
