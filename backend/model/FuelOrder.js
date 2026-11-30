
import mongoose from "mongoose";

const fuelOrderSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },

    fuelType: {
        type: String,
        required: true,
        enum: ["Petrol", "Diesel"]
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    address: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        default: "Pending"
    }

}, { timestamps: true })

const FuelOrder = mongoose.model("FuelOrder", fuelOrderSchema);

export default FuelOrder;
