
import express from "express";

import {
    getFuelOrders,
    addFuelOrder,
    getFuelOrder,
    updateFuelOrder,
    deleteFuelOrder
} from "../controller/fuelController.js";

import validateFuelOrder from "../middleware/validateFuelOrder.js";
import upload from "../middleware/upload.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

const router = express.Router();

router.get("/", getFuelOrders);

router.post("/", upload.single("file"), validateFuelOrder, addFuelOrder);

router.get("/:id", getFuelOrder);

router.put("/:id", validateFuelOrder, updateFuelOrder);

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
