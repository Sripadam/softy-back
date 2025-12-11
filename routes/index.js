import express from "express";
import userRoutes from "./authRoute.js";
import todoRoutes from "./todoRoute.js";
import contactRoutes from "./contactRoute.js";

const router = express.Router();

router.use("/auth", userRoutes);
router.use("/todos", todoRoutes);
router.use("/contacts", contactRoutes);
export default router;
