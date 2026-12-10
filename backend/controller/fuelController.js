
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

        return res.status(200).json(orders);

    } catch (error) {
        logger.error("Error fetching fuel orders", {
            error: error.message
        });

        return res.status(500).json({
            message: "Failed to fetch fuel orders"
        });
    }
};

// POST - Add fuel order
export const addFuelOrder = async (req, res) => {
    try {
        const {
            customerName,
            phone,
            fuelType,
            quantity,
            address
        } = req.body;

        if (
            !customerName ||
            !phone ||
            !fuelType ||
            quantity === undefined ||
            quantity === null ||
            quantity === "" ||
            !address
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const order = await FuelOrder.create({
            customerName,
            phone,
            fuelType,
            quantity,
            address,
            imageUrl,
            imagePublicId
        });

        logger.info("Fuel order added", {
            orderId: order._id
        });

        return res.status(201).json({
            message: "Fuel order created successfully",
            order
        });

    } catch (error) {
        logger.error("Error adding fuel order", {
            error: error.message
        });

        return handleWriteError(res, error);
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

        return res.status(200).json(order);

    } catch (error) {
        logger.error("Error fetching fuel order", {
            error: error.message
        });

        return res.status(400).json({
            message: "Invalid fuel order ID"
        });
    }
};

// PUT - Update fuel order
export const updateFuelOrder = async (req, res) => {
    try {
        const {
            customerName,
            phone,
            fuelType,
            quantity,
            address
        } = req.body;

        const updateData = {};

        if (customerName !== undefined) {
            updateData.customerName = customerName;
        }

        if (phone !== undefined) {
            updateData.phone = phone;
        }

        if (fuelType !== undefined) {
            updateData.fuelType = fuelType;
        }

        if (quantity !== undefined) {
            updateData.quantity = quantity;
        }

        if (address !== undefined) {
            updateData.address = address;
        }

        // Upload new image if provided
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            updateData.imageUrl = result.secure_url;
            updateData.imagePublicId = result.public_id;
        }

        const order = await FuelOrder.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!order) {
            return res.status(404).json({
                message: "Fuel order not found"
            });
        }

        logger.info("Fuel order updated", {
            orderId: order._id
        });

        return res.status(200).json({
            message: "Fuel order updated successfully",
            order
        });

    } catch (error) {
        logger.error("Error updating fuel order", {
            error: error.message
        });

        return handleWriteError(res, error, 400);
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

        return res.status(200).json({
            message: "Fuel order deleted successfully"
        });

    } catch (error) {
        logger.error("Error deleting fuel order", {
            error: error.message
        });

        return res.status(400).json({
            message: "Invalid fuel order ID"
        });
    }
};

// REGISTER USER
export const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (
            !name ||
            typeof email !== "string" ||
            !email.trim() ||
            !phone ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (await emailAlreadyRegistered(normalizedEmail)) {
            return res.status(409).json({
                message: "Email address is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email: normalizedEmail,
            phone,
            password: hashedPassword,
            role: "customer"
        });

        logger.info("User registered", {
            userId: user._id
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful"
        });

    } catch (error) {
        logger.error("Error registering user", {
            error: error.message
        });

        return handleWriteError(res, error);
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

        // Set authentication cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("User logged in", {
            userId: user._id
        });

        return res.status(200).json({
            success: true,
            message: "Login successful"
        });

    } catch (error) {
        logger.error("Error logging in user", {
            error: error.message
        });

        return res.status(500).json({
            message: "Login failed"
        });
    }
};


// LOGOUT USER
export const logoutUser = async (req, res) => {
    try {

        // Clear authentication cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        });

        logger.info("User logged out");

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        logger.error("Error logging out user", {
            error: error.message
        });

        return res.status(500).json({
            message: "Logout failed"
        });
    }
};

// GET USER PROFILE
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        logger.info("User profile fetched", {
            userId: user._id
        });

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        logger.error("Error fetching user profile", {
            error: error.message
        });

        return res.status(500).json({
            message: "Unable to fetch profile"
        });
    }
};

// Check whether email already exists
const emailAlreadyRegistered = async (email) => {
    if (typeof email !== "string" || !email.trim()) {
        return false;
    }

    return Boolean(
        await User.exists({
            email: email.trim().toLowerCase()
        })
    );
};

// Handle database errors
const handleWriteError = (res, error, fallbackStatus = 500) => {

    if (error.code === 11000) {
        return res.status(409).json({
            message: "Email address is already registered"
        });
    }

    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    return res.status(fallbackStatus).json({
        message: error.message
    });
};


// Update delivery status
export const updateDeliveryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Accepted",
            "Processing",
            "Delivered",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid delivery status"
            });
        }

        const order = await FuelOrder.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Fuel order not found"
            });
        }

        res.status(200).json({
            message: "Delivery status updated successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update delivery status",
            error: error.message
        });
    }
};


// Manager: View all registered users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            users
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch users",
            error: error.message
        });
    }
};


// Manager: View order summary
export const getOrderSummary = async (req, res) => {
    try {
        const totalOrders = await FuelOrder.countDocuments();

        const pendingOrders = await FuelOrder.countDocuments({
            status: "Pending"
        });

        const deliveredOrders = await FuelOrder.countDocuments({
            status: "Delivered"
        });

        res.status(200).json({
            totalOrders,
            pendingOrders,
            deliveredOrders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch order summary",
            error: error.message
        });
    }
};

