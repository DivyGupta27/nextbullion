import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
    email: string;
    password: string;
    role: "user" | "admin";
    isActive:boolean
}

const UserSchema = new Schema<IUser>(
    {
        email: { type: String, required: true },
        password: { type: String, required: true },
        role: { type: String, enum: ["user", "admin"], default: "user", required: true},
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const User = models.User || model<IUser>("User", UserSchema);

export default User;
