import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
    email: string;
    password: string;
    role: "user" | "admin";
    isActive: boolean;
    firstName?: string;
    lastName?: string;
    phone?: string;
    country?: string;
    address?: string;
    apt?: string;
    city?: string;
    state?: string;
    pin?: string;
}

const UserSchema = new Schema<IUser>(
    {
        email: { type: String, required: true },
        password: { type: String, required: true },
        role: { type: String, enum: ["user", "admin"], default: "user", required: true},
        isActive: { type: Boolean, default: true },
        firstName: { type: String },
        lastName: { type: String },
        phone: { type: String },
        country: { type: String },
        address: { type: String },
        apt: { type: String },
        city: { type: String },
        state: { type: String },
        pin: { type: String },
    },
    { timestamps: true }
);

const User = models.User || model<IUser>("User", UserSchema);

export default User;
