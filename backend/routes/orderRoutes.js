import express from "express";
import { createOrder, getOrders, updateOrderStatus,getOrderById } from "../controllers/orderController.js";
import { validate } from "../middlewares/validate.js";
import { createOrderSchema, updateStatusSchema } from "../schemas/orderSchema.js";

const router = express.Router();

router.post("/", validate(createOrderSchema), createOrder);
router.get("/", getOrders);
router.patch("/:id/status", validate(updateStatusSchema), updateOrderStatus);
router.get("/:id", getOrderById);

export default router;