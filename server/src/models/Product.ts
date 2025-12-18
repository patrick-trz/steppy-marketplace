import { Schema, model, Document, Types } from "mongoose";

export interface IProduct extends Document {
  title: string;
  price: number;
  stock: number;
  seller: Types.ObjectId;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export const Product = model<IProduct>("Product", ProductSchema);
