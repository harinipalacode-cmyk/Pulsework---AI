
import express from "express";

import {
    getFuelOrders,
    addFuelOrder,
    getFuelOrder,
    updateFuelOrder,
    deleteFuelOrder
} from "../controller/fuelController.js";

import validateFuelOrder from "../middleware/validateFuelOrder.js";

const router = express.Router();

router.get("/", getFuelOrders);
router.post("/", validateFuelOrder, addFuelOrder);
router.get("/:id", getFuelOrder);
router.put("/:id", validateFuelOrder, updateFuelOrder);
router.delete("/:id", deleteFuelOrder);

export default router;
