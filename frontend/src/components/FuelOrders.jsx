
import { useState, useEffect } from "react";

import {
    getFuelOrders,
    addFuelOrder,
    updateFuelOrder,
    deleteFuelOrder
} from "../services/Fuel";

function FuelOrders() {
    const [fuelOrders, setFuelOrders] = useState([]);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        customerName: "",
        phone: "",
        fuelType: "",
        quantity: "",
        address: ""
    });

    // GET - Fetch fuel orders
    useEffect(() => {
        let isMounted = true;

        getFuelOrders()
            .then((data) => {
                if (isMounted) {
                    setFuelOrders(
                        Array.isArray(data) ? data : data.orders || []
                    );
                }
            })
            .catch((error) => {
                console.log("Error fetching fuel orders:", error);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            customerName: "",
            phone: "",
            fuelType: "",
            quantity: "",
            address: ""
        });

        setEditId(null);
    };

    // POST and PUT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const orderData = {
                ...formData,
                quantity: Number(formData.quantity)
            };

            const response = editId
                ? await updateFuelOrder(editId, orderData)
                : await addFuelOrder(orderData);

            const savedOrder = response.order || response;

            if (editId) {
                setFuelOrders((current) =>
                    current.map((order) =>
                        order._id === editId ? savedOrder : order
                    )
                );

                alert("Fuel order updated successfully");
            } else {
                setFuelOrders((current) => [
                    ...current,
                    savedOrder
                ]);

                alert("Fuel order added successfully");
            }

            resetForm();

        } catch (error) {
            console.log("Error submitting order:", error);

            const message =
                error.response?.data?.message ||
                error.message ||
                "Unknown error";

            alert(`Error: ${message}`);
        }
    };

    // Edit order
    const handleEdit = (order) => {
        setFormData({
            customerName: order.customerName || "",
            phone: order.phone || "",
            fuelType: order.fuelType || "",
            quantity: order.quantity || "",
            address: order.address || ""
        });

        setEditId(order._id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE order
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this fuel order?"
        );

        if (!confirmDelete) return;

        try {
            await deleteFuelOrder(id);

            setFuelOrders((current) =>
                current.filter((order) => order._id !== id)
            );

            alert("Fuel order deleted successfully");

        } catch (error) {
            console.log(error);
            alert("Error deleting fuel order");
        }
    };

    return (
        <div className="bg-slate-100 min-h-screen p-4 md:p-8">
            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Fuel Order Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Book fuel and manage your emergency fuel delivery orders.
                    </p>
                </div>

                {/* Order Form */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">

                    {/* Form Header */}
                    <div className="bg-slate-800 text-white p-6">
                        <h2 className="text-xl font-bold">
                            {editId
                                ? "Update Fuel Order"
                                : "⛽ Book Your Fuel"}
                        </h2>

                        <p className="text-gray-300 text-sm mt-2">
                            Enter your contact and fuel delivery details.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 md:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Customer Name */}
                            <div>
                                <label className="block font-semibold mb-2 text-slate-700">
                                    Contact Name
                                </label>

                                <input
                                    type="text"
                                    name="customerName"
                                    placeholder="Enter customer name"
                                    value={formData.customerName}
                                    onChange={handleChange}
                                    minLength="3"
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block font-semibold mb-2 text-slate-700">
                                    Contact Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    minLength="10"
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>

                            {/* Fuel Type */}
                            <div>
                                <label className="block font-semibold mb-2 text-slate-700">
                                    Fuel Type
                                </label>

                                <select
                                    name="fuelType"
                                    value={formData.fuelType}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                                >
                                    <option value="">Select Fuel Type</option>
                                    <option value="Petrol">Petrol</option>
                                    <option value="Diesel">Diesel</option>
                                </select>
                            </div>

                            {/* Quantity */}
                            <div>
                                <label className="block font-semibold mb-2 text-slate-700">
                                    Quantity (Litres)
                                </label>

                                <input
                                    type="number"
                                    name="quantity"
                                    placeholder="Enter quantity in litres"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    min="1"
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>

                            {/* Delivery Address */}
                            <div className="md:col-span-2">
                                <label className="block font-semibold mb-2 text-slate-700">
                                    Delivery Address
                                </label>

                                <textarea
                                    name="address"
                                    placeholder="Enter the location where you need fuel delivery"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows="3"
                                    minLength="5"
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                                />
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 mt-7 flex-wrap">
                            <button
                                type="submit"
                                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                            >
                                {editId ? "Update Order" : "Submit Fuel Request"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Fuel Orders Table */}
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold text-slate-800 mb-5">
                        Fuel Orders List
                    </h2>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-800 text-white">
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Phone</th>
                                    <th className="p-3">Fuel Type</th>
                                    <th className="p-3">Quantity</th>
                                    <th className="p-3">Address</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {fuelOrders.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center p-6 text-gray-500"
                                        >
                                            No fuel orders available.
                                        </td>
                                    </tr>
                                ) : (
                                    fuelOrders.map((order) => (
                                        <tr
                                            key={order._id}
                                            className="border-b hover:bg-gray-50"
                                        >
                                            <td className="p-3">
                                                {order.customerName}
                                            </td>

                                            <td className="p-3">
                                                {order.phone}
                                            </td>

                                            <td className="p-3">
                                                {order.fuelType}
                                            </td>

                                            <td className="p-3">
                                                {order.quantity} L
                                            </td>

                                            <td className="p-3">
                                                {order.address}
                                            </td>

                                            <td className="p-3">
                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    order.status?.toLowerCase() === "delivered"
                                                        ? "bg-green-100 text-green-700"
                                                        : order.status?.toLowerCase() === "pending"
                                                        ? "bg-orange-100 text-orange-700"
                                                        : "bg-gray-100 text-gray-700"
                                                }`}>
                                                    {order.status || "Not specified"}
                                                </span>
                                            </td>

                                            <td className="p-3">
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(order)}
                                                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(order._id)}
                                                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FuelOrders;
