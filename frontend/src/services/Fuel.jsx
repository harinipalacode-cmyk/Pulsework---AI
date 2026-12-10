
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const API_URL = `${BASE_URL.replace(/\/$/, "")}/api/FuelOrder`;

// GET - Get all fuel orders
export const getFuelOrders = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });
    return response.data;
};

// POST - Add fuel order
export const addFuelOrder = async (order) => {
    const response = await axios.post(API_URL, order, {
        withCredentials: true
    });
    return response.data;
};

// PUT - Update fuel order
export const updateFuelOrder = async (id, order) => {
    const response = await axios.put(`${API_URL}/${id}`, order, {
        withCredentials: true
    });
    return response.data;
};

// DELETE - Delete fuel order
export const deleteFuelOrder = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
        withCredentials: true
    });
    return response.data;
};

// LOGIN
export const loginUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/login`,
        user,
        { withCredentials: true }
    );
    return response.data;
};

// REGISTER
export const registerUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/register`,
        user,
        { withCredentials: true }
    );
    return response.data;
};

// Supplier and Manager: Update delivery status
export const updateDeliveryStatus = async (id, status) => {
    const response = await axios.patch(
        `${API_URL}/${id}/status`,
        { status },
        { withCredentials: true }
    );
    return response.data;
};

// Manager: Get all registered users
export const getAllUsers = async () => {
    const response = await axios.get(
        `${API_URL}/users`,
        { withCredentials: true }
    );
    return response.data;
};

// Manager: Get order summary
export const getOrderSummary = async () => {
    const response = await axios.get(
        `${API_URL}/summary`,
        { withCredentials: true }
    );
    return response.data;
};

// Check logged-in user
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        { withCredentials: true }
    );
    return response.data;
};

// LOGOUT
export const logoutUser = async () => {
    const response = await axios.post(
        `${API_URL}/logout`,
        {},
        { withCredentials: true }
    );

    return response.data;
};