import express from "express";
import {
  createBranch,
  getBranches,
  getAllUsers,
  getAllOrders,
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/branch", protect, adminOnly, createBranch);
router.get("/branch", protect, adminOnly, getBranches);

router.get("/users", protect, adminOnly, getAllUsers);
router.get("/orders", protect, adminOnly, getAllOrders);

export default router;