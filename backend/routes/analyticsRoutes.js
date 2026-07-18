import express from "express";
import { ordersPerDay, revenuePerStore, topSellingItems } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/orders-per-day", ordersPerDay);
router.get("/revenue-per-store", revenuePerStore);
router.get("/top-selling-items", topSellingItems);

export default router;