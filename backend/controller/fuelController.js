
import FuelOrder from "../model/FuelOrder.js";
import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import logger from "../utils/logger.js";

// GET all fuel orders
export const getFuelOrders = async (req, res) => {
    try {
        const orders = await FuelOrder.find();

        logger.info("All fuel orders fetched");

        res.status(200).json(orders);

    } catch (error) {
        logger.error("Error fetching fuel orders", {
            error: error.message
        });

        res.status(500).json({
            message: error.message
        });
    }
};

// POST - Add fuel order
export const addFuelOrder = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const order = await FuelOrder.create({
            customerName: req.body.customerName,
            phone: req.body.phone,
            fuelType: req.body.fuelType,
            quantity: req.body.quantity,
            address: req.body.address,
            imageUrl,
            imagePublicId
        });

        logger.info("Fuel order added", {
            orderId: order._id
        });

        res.status(201).json({
            message: "Fuel order created successfully",
            order
        });

    } catch (error) {
        logger.error("Error adding fuel order", {
            error: error.message
        });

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

    } catch (error) {
        logger.error("Error fetching fuel order", {
            error: error.message
        });

        res.status(500).json({
            message: error.message
        });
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

        logger.info("Fuel order updated", {
            orderId: order._id
        });

        res.status(200).json({
            message: "Fuel order updated successfully",
            order
        });

    } catch (error) {
        logger.error("Error updating fuel order", {
            error: error.message
        });

        res.status(400).json({
            message: error.message
        });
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

        logger.info("Fuel order deleted", {
            orderId: order._id
        });

        res.status(200).json({
            message: "Fuel order deleted successfully"
        });

    } catch (error) {
        logger.error("Error deleting fuel order", {
            error: error.message
        });

        res.status(500).json({
            message: error.message
        });
    }
};

// REGISTER USER
export const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (
            !name ||
            !email ||
            !phone ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email: email.trim().toLowerCase(),
            phone,
            password: hashedPassword,
            role: "customer"
        });

        logger.info("User registered", {
            userId: user._id
        });

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {
        logger.error("Error registering user", {
            error: error.message
        });

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

// LOGIN USER
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("User logged in", {
            userId: user._id
        });

        res.status(200).json({
            success: true,
            message: "Login successful"
        });

    } catch (error) {
        logger.error("Error logging in user", {
            error: error.message
        });

        res.status(500).json({
            message: "Login failed"
        });
    }
};

// GET USER PROFILE
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(
            req.user.id
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        logger.info("User profile fetched", {
            userId: user._id
        });

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        logger.error("Error fetching user profile", {
            error: error.message
        });

        res.status(500).json({
            message: error.message
        });
    }
};
