
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import fuelRouter from "./route/fuelRoutes.js";
import aiRouter from "./route/aiRouter.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(helmet());

app.use(cors({
    origin: (process.env.FRONTEND_ORIGIN || "http://localhost:5173,http://localhost:5174")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    credentials: true
}));

// Fuel Order routes
app.use("/api/FuelOrder", fuelRouter);

// Gemini AI chatbot routes
app.use("/api/ai", aiRouter);

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Error handler
app.use(errorHandler);

export default app;
