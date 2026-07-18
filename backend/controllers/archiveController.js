import Order from "../models/Order.js";
import OrderArchive from "../models/OrderArchive.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const archiveOldOrders = asyncHandler(async (req, res) => {
//   const THIRTY_DAYS_AGO = new Date(Date.now() - 5 * 60 * 1000);
  const THIRTY_DAYS_AGO = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const oldOrders = await Order.find({ created_at: { $lt: THIRTY_DAYS_AGO } });

  if (oldOrders.length === 0) {
    return res.status(200).json({ success: true, message: "No orders to archive", archivedCount: 0 });
  }

  const archiveDocs = oldOrders.map((order) => ({
    original_id: order._id,
    store_id: order.store_id,
    items: order.items,
    total_amount: order.total_amount,
    status: order.status,
    created_at: order.created_at,
  }));

  await OrderArchive.insertMany(archiveDocs);

  const idsToDelete = oldOrders.map((order) => order._id);
  await Order.deleteMany({ _id: { $in: idsToDelete } });

  res.status(200).json({
    success: true,
    message: `${oldOrders.length} orders archived successfully`,
    archivedCount: oldOrders.length,
  });
});