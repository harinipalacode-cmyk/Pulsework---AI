
import express from "express";

import {
    getFuelOrders,
    addFuelOrder,
    getFuelOrder,
    updateFuelOrder,
    deleteFuelOrder,
    registerUser,
    loginUser,
    logoutUser,
    getProfile,
    updateDeliveryStatus,
    getAllUsers,
    getOrderSummary
} from "../controller/fuelController.js";

import roleMiddleware from "../middleware/roleMiddleware.js";

import validateFuelOrder from "../middleware/validateFuelOrder.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

const router = express.Router();

// REGISTER user
router.post(
    "/register",
    registerUser
);

// LOGIN user
router.post(
    "/login",
    loginUser
);

// LOGOUT user
router.post(
    "/logout",
    logoutUser
);

// GET user profile
router.get(
    "/profile",
    authMiddleware,
    getProfile
);


 // Supplier and Manager: Update delivery status
router.patch(
    "/:id/status",
    authMiddleware,
    roleMiddleware("supplier", "manager"),
    updateDeliveryStatus
);

// Manager: View all registered users
router.get(
    "/users",
    authMiddleware,
    roleMiddleware("manager"),
    getAllUsers
);

// Manager: View order summary
router.get(
    "/summary",
    authMiddleware,
    roleMiddleware("manager"),
    getOrderSummary
);


// GET all fuel orders
router.get(
    "/",
    getFuelOrders
);

// POST - Add fuel order
router.post(
    "/",
    upload.single("file"),
    validateFuelOrder,
    addFuelOrder
);

// GET one fuel order
router.get(
    "/:id",
    getFuelOrder
);

// PUT - Update fuel order
router.put(
    "/:id",
    upload.single("file"),
    validateFuelOrder,
    updateFuelOrder
);

// DELETE fuel order
router.delete(
    "/:id",
    deleteFuelOrder
);

// UPLOAD image separately
router.post(
    "/upload",
    upload.single("file"),
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "No file uploaded"
                });
            }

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
    }
);

export default router;
