import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ICollection extends Document {
  title: string;
  slug: string;
  image: string;
}

const CollectionSchema = new Schema<ICollection>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true },
    image: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Collection = models.Collection || model<ICollection>("Collection", CollectionSchema);

export default Collection;
