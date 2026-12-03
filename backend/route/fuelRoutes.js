
import express from "express";

import {
    getFuelOrders,
    addFuelOrder,
    getFuelOrder,
    updateFuelOrder,
    deleteFuelOrder,
    registerUser,
    loginUser,
    getProfile
} from "../controller/fuelController.js";

import validateFuelOrder from "../middleware/validateFuelOrder.js";
import upload from "../middleware/upload.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all fuel orders
router.get("/", getFuelOrders);

// POST - Add fuel order with image
router.post("/", upload.single("file"), validateFuelOrder, addFuelOrder);

// REGISTER user
router.post("/register", registerUser);

// LOGIN user
router.post("/login", loginUser);

// GET user profile
router.get("/profile", authMiddleware, getProfile);

// GET one fuel order
router.get("/:id", getFuelOrder);

// PUT - Update fuel order
router.put("/:id", validateFuelOrder, updateFuelOrder);

// DELETE fuel order
router.delete("/:id", deleteFuelOrder);

// Upload image separately
router.post("/upload", upload.single("file"), async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        });
    }

    try {
        const result = await uploadToCloudinary(req.file.buffer);

        return res.status(200).json({
            message: "File uploaded successfully",
            imageUrl: result.secure_url,
            imagePublicId: result.public_id
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || "Cloudinary upload failed"
        });
    }
});

export default router;
