
import { useState, useEffect } from "react";
import { getFuelOrders } from "../services/Fuel";
import socket from "../services/socket";

const Dashboard = () => {

    const [fuelOrders, setFuelOrders] = useState([]);

    // Fetch fuel orders from backend
    useEffect(() => {

        const fetchOrders = async () => {
            try {
                const data = await getFuelOrders();
                setFuelOrders(data);
            } catch (error) {
                console.log("Error fetching orders:", error);
            }
        };

        fetchOrders();

    }, []);

    // Socket connection
    useEffect(() => {

        socket.connect();

        socket.on("connect", () => {
            console.log("Connected to server:", socket.id);
        });

        socket.on("connect_error", (error) => {
            console.log("Connection error:", error.message);
        });

        socket.on("disconnect", () => {
            console.log("Disconnected from server");
        });

        return () => {
            socket.off("connect");
            socket.off("connect_error");
            socket.off("disconnect");
            socket.disconnect();
        };

    }, []);

    // Calculate order counts
    const totalOrders = fuelOrders.length;

    const pendingOrders = fuelOrders.filter(
        (order) => order.status?.toLowerCase() === "pending"
    ).length;

    const deliveredOrders = fuelOrders.filter(
        (order) => order.status?.toLowerCase() === "delivered"
    ).length;

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-2">
                Dashboard
            </h1>

            <p className="text-gray-600 mb-6">
                Welcome to Emergency Fuel Delivery System
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Total Orders */}
                <div className="bg-white p-5 rounded shadow">
                    <h2 className="text-gray-500">
                        Total Orders
                    </h2>

                    <h1 className="text-2xl font-bold">
                        {totalOrders}
                    </h1>
                </div>

                {/* Pending Orders */}
                <div className="bg-white p-5 rounded shadow">
                    <h2 className="text-gray-500">
                        Pending Orders
                    </h2>

                    <h1 className="text-2xl font-bold text-orange-500">
                        {pendingOrders}
                    </h1>
                </div>

                {/* Delivered Orders */}
                <div className="bg-white p-5 rounded shadow">
                    <h2 className="text-gray-500">
                        Delivered
                    </h2>

                    <h1 className="text-2xl font-bold text-green-600">
                        {deliveredOrders}
                    </h1>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;
