import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    store_id: {
      type: String,
      required: true,
      index: true, 
    },
    items: [
      {
        item_id: { type: String, required: true },
        qty: { type: Number, required: true, min: 1 },
      },
    ],
    total_amount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["PLACED", "PREPARING", "COMPLETED"],
      default: "PLACED",
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

orderSchema.index({ store_id: 1, created_at: -1 });

const Order = mongoose.model("Order", orderSchema);

export default Order;