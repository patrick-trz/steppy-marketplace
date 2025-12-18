import { Schema, model, Document, Types } from "mongoose";

export interface IOrder extends Document {
  user: Types.ObjectId;
  products: Types.ObjectId[];
  status: "PENDING" | "PAID" | "SHIPPED";
  totalPrice: number;
}

const OrderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    products: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    status: {
      type: String,
      enum: ["PENDING", "PAID", "SHIPPED"],
      default: "PENDING"
    },
    totalPrice: { type: Number, required: true }
  },
  { timestamps: true }
);

export const Order = model<IOrder>("Order", OrderSchema);
