import express from "express";  // FOR ROUTING PURPOSE
import helmet from "helmet";   // FOR SECURITY PURPOSE
import errorHandler from "./middleware/errorHandler.js";
import fuelRouter from "./route/fuelRoutes.js";
import cors from "cors";

const app = express();
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173,http://localhost:5174")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(express.json());  // read json data from request body
app.use(helmet());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

app.use(cors({ origin: allowedOrigins }));

app.use("/api/FuelOrder", fuelRouter);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

app.use(errorHandler);

export default app;