import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IFaq extends Document {
  name: string;
  email: string;
  subject: string;
}

const FaqSchema = new Schema<IFaq>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
  },
  { timestamps: true }
);

const Faq = models.Faq || model<IFaq>("Faq", FaqSchema);

export default Faq;
