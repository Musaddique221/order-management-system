import Order from "../models/Order.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const ordersPerDay = asyncHandler(async (req, res) => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$created_at" },
        },
        totalOrders: { $sum: 1 },
      },
    },
    { $sort: { _id: -1 } },
  ]);

  res.status(200).json({ success: true, data: result });
});

export const revenuePerStore = asyncHandler(async (req, res) => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: "$store_id",
        totalRevenue: { $sum: "$total_amount" },
        totalOrders: { $sum: 1 },
      },
    },
    { $sort: { totalRevenue: -1 } },
  ]);

  res.status(200).json({ success: true, data: result });
});


export const topSellingItems = asyncHandler(async (req, res) => {
  const result = await Order.aggregate([
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.item_id",
        totalQtySold: { $sum: "$items.qty" },
      },
    },
    { $sort: { totalQtySold: -1 } },
    { $limit: 5 },
  ]);

  res.status(200).json({ success: true, data: result });
});