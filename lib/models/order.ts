import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IOrderItem {
  product_id: string;
  title: string;
  price: number;
  quantity: number;
  weight?: string;
  image?: string;
}

export interface IShippingAddress {
  firstName: string;
  lastName?: string;
  country?: string;
  address: string;
  apt?: string;
  city: string;
  state?: string;
  pin?: string;
  phone?: string;
}

export interface IOrder extends Document {
  user_id: string;
  email: string;
  items: IOrderItem[];
  shippingAddress: IShippingAddress;
  total: number;
  paymentMethod: string;
  paymentStatus: "created" | "pending" | "paid" | "failed";
  paymentInfo?: any;
}

const OrderSchema = new Schema<IOrder>(
  {
    user_id: { type: String, required: true },
    email: { type: String, required: true },
    items: [{
      product_id: { type: String, required: true },
      title: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      weight: { type: String },
      image: { type: String },
    }],
    shippingAddress: {
      firstName: { type: String, required: true },
      lastName: { type: String },
      country: { type: String },
      address: { type: String, required: true },
      apt: { type: String },
      city: { type: String },
      state: { type: String },
      pin: { type: String },
      phone: { type: String },
    },
    total: { type: Number, required: true },
    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String, enum: ["created", "pending", "paid", "failed"], default: "created" },
    paymentInfo: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

const Order = models.Order || model<IOrder>("Order", OrderSchema);

export default Order;
