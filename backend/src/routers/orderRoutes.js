import express from "express";
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// User operations
router.post("/", createOrder);
router.get("/user", protect, getUserOrders);
router.get("/:id", protect, getOrderById);

// Admin updates order status
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;