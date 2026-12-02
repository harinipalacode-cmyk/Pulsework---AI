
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

    imageUrl: {
        type: String,
        default: ""
    },

    imagePublicId: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        default: "Pending"
    }

});

const FuelOrder = mongoose.model("FuelOrder", fuelOrderSchema);

export default FuelOrder;
