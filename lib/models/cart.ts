import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ICart extends Document {
    user_id: string,
    email:string,
    product_id:string,
    title: string;
    price: number;
    quantity: number;
    weight: string;
    image: string;
}

const CartSchema = new Schema<ICart>(
    {
        user_id: { type: String, required: true },
        email: { type: String, required: true },
        product_id: { type: String, required: true },
        title: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
        weight: { type: String, required: true },
        image: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

const Cart = models.Cart || model<ICart>("Cart", CartSchema);

export default Cart;
