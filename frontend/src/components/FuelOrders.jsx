import { useState, useEffect } from "react";
import {
    getFuelOrders,
    addFuelOrder,
    updateFuelOrder,
    deleteFuelOrder
} from "../services/Fuel";

function FuelOrders() {

    const [fuelOrders, setFuelOrders] = useState([]);

    const [formData, setFormData] = useState({
        customerName: "",
        phone: "",
        fuelType: "",
        quantity: "",
        address: ""
    });

    const [editId, setEditId] = useState(null);

    // GET - Fetch fuel orders
    const fetchFuelOrders = async () => {
        try {
            const data = await getFuelOrders();
            setFuelOrders(data);
        } catch (error) {
            console.log("Error fetching fuel orders:", error);
        }
    };

    useEffect(() => {
        let active = true;

        getFuelOrders()
            .then((data) => {
                if (active) setFuelOrders(data);
            })
            .catch((error) => {
                console.log("Error fetching fuel orders:", error);
            });

        return () => {
            active = false;
        };
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // POST - Add fuel order
    // PUT - Update fuel order
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const orderData = {
                ...formData,
                quantity: Number(formData.quantity)
            };

            const savedOrder = editId
                ? await updateFuelOrder(editId, orderData)
                : await addFuelOrder(orderData);

            if (editId) {
                setFuelOrders((current) =>
                    current.map((order) => order._id === editId ? savedOrder : order)
                );
                alert("Fuel order updated successfully");
            } else {
                setFuelOrders((current) => [...current, savedOrder]);
                alert("Fuel order added successfully");
            }

            setFormData({
                customerName: "",
                phone: "",
                fuelType: "",
                quantity: "",
                address: ""
            });

            setEditId(null);
        } catch (error) {
            console.error("Error submitting fuel order:", error);
            const message = error.response?.data?.message || error.message || "Unknown error";
            alert(`Error submitting fuel order: ${message}`);
        }
    };

    // Cancel update
    const handleCancel = () => {
        setEditId(null);

        setFormData({
            customerName: "",
            phone: "",
            fuelType: "",
            quantity: "",
            address: ""
        });
    };

    // Edit fuel order
    const handleEdit = (order) => {
        setFormData({
            customerName: order.customerName,
            phone: order.phone,
            fuelType: order.fuelType,
            quantity: order.quantity,
            address: order.address
        });

        setEditId(order._id);
    };

    // DELETE - Delete fuel order
    const handleDelete = async (id) => {
        try {
            await deleteFuelOrder(id);
            alert("Fuel order deleted successfully");

            fetchFuelOrders();
        } catch (error) {
            console.log(error);
            alert("Error deleting fuel order");
        }
    };

    return (
        <div style={{ padding: "30px" }}>

            <h1>Fuel Order Management</h1>

            <h2>
                {editId ? "Update Fuel Order" : "Add Fuel Order"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="customerName"
                    placeholder="Enter Customer Name"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Enter Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <select
                    name="fuelType"
                    value={formData.fuelType}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Fuel Type</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                </select>
                <br /><br />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Enter Quantity in Litres"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    required
                />
                <br /><br />

                <textarea
                    name="address"
                    placeholder="Enter Delivery Address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                />
                <br /><br />

                <button type="submit">
                    {editId ? "Update Order" : "Add Order"}
                </button>

                {editId && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            <h2>Fuel Order List</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Fuel Type</th>
                        <th>Quantity (Litres)</th>
                        <th>Address</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {fuelOrders.map((order) => (
                        <tr key={order._id}>
                            <td>{order.customerName}</td>
                            <td>{order.phone}</td>
                            <td>{order.fuelType}</td>
                            <td>{order.quantity}</td>
                            <td>{order.address}</td>
                            <td>{order.status}</td>
                            <td>
                                <button onClick={() => handleEdit(order)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(order._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default FuelOrders;