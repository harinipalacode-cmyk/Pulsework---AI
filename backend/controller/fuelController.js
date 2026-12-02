
import FuelOrder from "../model/FuelOrder.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
// GET all fuel orders
export const getFuelOrders = async (req, res) => {
  try {
    const orders = await FuelOrder.find();

    res.status(200).json(orders);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST - Add fuel order

export const addFuelOrder = async (req, res) => {
  try {

    let imageUrl = "";
    let imagePublicId = "";

    // Upload image to Cloudinary
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    // Save fuel order in MongoDB
    const order = await FuelOrder.create({
      customerName: req.body.customerName,
      phone: req.body.phone,
      fuelType: req.body.fuelType,
      quantity: req.body.quantity,
      address: req.body.address,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });

    res.status(201).json({
      message: "Fuel order created successfully",
      order: order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET one fuel order
export const getFuelOrder = async (req, res) => {
  try {
    const order = await FuelOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Fuel order not found"
      });
    }

    res.status(200).json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update fuel order
export const updateFuelOrder = async (req, res) => {
  try {
    const order = await FuelOrder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Fuel order not found"
      });
    }

    res.status(200).json({
      message: "Fuel order updated successfully",
      order: order
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE fuel order
export const deleteFuelOrder = async (req, res) => {
  try {
    const order = await FuelOrder.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Fuel order not found"
      });
    }

    res.status(200).json({
      message: "Fuel order deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
