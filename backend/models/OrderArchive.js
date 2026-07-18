import mongoose from "mongoose";

const orderArchiveSchema = new mongoose.Schema(
  {
    original_id: { type: mongoose.Schema.Types.ObjectId, required: true },
    store_id: { type: String, required: true, index: true },
    items: [
      {
        item_id: { type: String, required: true },
        qty: { type: Number, required: true },
      },
    ],
    total_amount: { type: Number, required: true },
    status: { type: String, required: true },
    created_at: { type: Date, required: true },
    archived_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const OrderArchive = mongoose.model("OrderArchive", orderArchiveSchema);

export default OrderArchive;