import Order from "../models/Order.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import {io} from "../server.js"

export const createOrder = asyncHandler(async (req, res) => {
  //  console.log("Received order data:", req.body);
  const order = await Order.create(req.body);
    // console.log("Order created:", order);
    io.to(order.store_id).emit("new_order", order); 
  res.status(201).json({ success: true, data: order });
});

export const getOrders = asyncHandler(async (req, res) => {
  const { store_id, page = 1, limit = 10 } = req.query;

  if (!store_id) {
    return res.status(400).json({ success: false, message: "store_id is required" });
  }

  const pageNum = Math.max(parseInt(page), 1);
  const limitNum = Math.max(parseInt(limit), 1);
  const skip = (pageNum - 1) * limitNum;

  const [orders, total] = await Promise.all([
    Order.find({ store_id }).sort({ created_at: -1 }).skip(skip).limit(limitNum),
    Order.countDocuments({ store_id }),
  ]);

  res.status(200).json({
    success: true,
    data: orders,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  });
});

export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const order = await Order.findById(id);

  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }

  res.status(200).json({ success: true, data: order });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }
  
    io.to(order.store_id).emit("order_status_updated", order);
  res.status(200).json({ success: true, data: order });
});