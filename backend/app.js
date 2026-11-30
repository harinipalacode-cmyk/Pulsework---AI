import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import fuelRouter from "./route/fuelRoutes.js";

const app = express();

app.use(express.json());
app.use(helmet());

app.use("/api/FuelOrder", fuelRouter);

// Simple API route
app.get("/", (req, res) => {
    res.json({
        message: "Fuel Delivery API is running"
    });
});

app.use(errorHandler);

export default app;