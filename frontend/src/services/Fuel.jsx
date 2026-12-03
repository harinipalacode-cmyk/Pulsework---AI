import axios from "axios";

const API_URL = "http://localhost:5001/api/FuelOrder";

// GET - Get all fuel orders
export const getFuelOrders = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add fuel order
export const addFuelOrder = async (order) => {
    const response = await axios.post(API_URL, order);
    return response.data;
};

// PUT - Update fuel order
export const updateFuelOrder = async (id, order) => {
    const response = await axios.put(`${API_URL}/${id}`, order);
    return response.data;
};

// DELETE - Delete fuel order
export const deleteFuelOrder = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

// LOGIN - User login

export const loginUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/login`,
        user,
        { withCredentials: true }
    );

    return response.data;
};

// REGISTER - User registration

export const registerUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/register`,
        user
    );

    return response.data;
};