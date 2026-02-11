import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ICollection extends Document {
  title: string;
  image: string;
}

const CollectionSchema = new Schema<ICollection>(
  {
    title: { type: String, required: true },
    image: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Collection = models.Collection || model<ICollection>("Collection", CollectionSchema);

export default Collection;
