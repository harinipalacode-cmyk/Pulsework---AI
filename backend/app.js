
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import cors from "cors";

import errorHandler from "./middleware/errorHandler.js";
import fuelRouter from "./route/fuelRoutes.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

const allowedOrigins = (
    process.env.FRONTEND_ORIGIN ||
    "http://localhost:5173,http://localhost:5174"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(helmet());

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/FuelOrder", fuelRouter);
app.use("/api/ai", aiRouter);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

app.use(errorHandler);

export default app;
