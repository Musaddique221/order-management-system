import express from "express";
import { archiveOldOrders } from "../controllers/archiveController.js";

const router = express.Router();

router.post("/archive-old-orders", archiveOldOrders);

export default router;