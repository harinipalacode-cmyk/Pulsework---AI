
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getFuelOrders } from "../services/Fuel";

const Dashboard = () => {

    const [fuelOrders, setFuelOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch fuel orders when Refresh is clicked
    const fetchOrders = async () => {
        try {
            setLoading(true);

            const data = await getFuelOrders();

            setFuelOrders(
                Array.isArray(data) ? data : data.orders || []
            );

        } catch (error) {
            console.log("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    };

    // Initial fuel orders loading
    useEffect(() => {
        let isMounted = true;

        const loadOrders = async () => {
            try {
                const data = await getFuelOrders();

                if (isMounted) {
                    setFuelOrders(
                        Array.isArray(data) ? data : data.orders || []
                    );
                }

            } catch (error) {
                if (isMounted) {
                    console.log("Error fetching orders:", error);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadOrders();

        return () => {
            isMounted = false;
        };
    }, []);

    // Calculate dashboard values
    const totalOrders = fuelOrders.length;

    const pendingOrders = fuelOrders.filter(
        (order) => order.status?.toLowerCase() === "pending"
    ).length;

    const deliveredOrders = fuelOrders.filter(
        (order) => order.status?.toLowerCase() === "delivered"
    ).length;

    const totalFuel = fuelOrders.reduce(
        (total, order) => total + Number(order.quantity || 0), 0
    );

    // Get latest five orders
    const recentOrders = [...fuelOrders].slice(-5).reverse();

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            {/* Welcome Section */}
            <div className="bg-slate-800 text-white p-8 rounded-xl mb-6">

                <h1 className="text-3xl font-bold mb-2">
                    Welcome to Your Dashboard!
                </h1>

                <p className="text-gray-300">
                    Manage fuel orders, monitor deliveries and
                    keep track of your fuel supply.
                </p>

            </div>

            {/* Overview Cards */}
            <h2 className="text-xl font-bold mb-4">
                Fuel Delivery Overview
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Total Orders</p>
                    <h2 className="text-3xl font-bold text-blue-600 mt-2">
                        {loading ? "..." : totalOrders}
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                        All fuel orders
                    </p>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Pending Orders</p>
                    <h2 className="text-3xl font-bold text-orange-500 mt-2">
                        {loading ? "..." : pendingOrders}
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                        Awaiting delivery
                    </p>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Delivered Orders</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {loading ? "..." : deliveredOrders}
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                        Successfully delivered
                    </p>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Total Fuel</p>
                    <h2 className="text-3xl font-bold text-purple-600 mt-2">
                        {loading ? "..." : totalFuel}
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                        Litres ordered
                    </p>
                </div>

            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-bold mb-4">
                Quick Actions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                <Link
                    to="/fuelorders"
                    className="bg-orange-500 text-white p-6 rounded-xl shadow hover:bg-orange-600"
                >
                    <h3 className="text-xl font-bold mb-2">
                        + Add Fuel Order
                    </h3>
                    <p>Create and manage fuel orders.</p>
                </Link>

                <Link
                    to="/trackdelivery"
                    className="bg-blue-600 text-white p-6 rounded-xl shadow hover:bg-blue-700"
                >
                    <h3 className="text-xl font-bold mb-2">
                        Track Delivery
                    </h3>
                    <p>Check your fuel delivery status.</p>
                </Link>

                <Link
                    to="/chatbot"
                    className="bg-purple-600 text-white p-6 rounded-xl shadow hover:bg-purple-700"
                >
                    <h3 className="text-xl font-bold mb-2">
                        AI Assistant
                    </h3>
                    <p>Get help from our AI chatbot.</p>
                </Link>

            </div>

            {/* Recent Orders */}
            <div className="bg-white p-6 rounded-xl shadow mb-8">

                <div className="flex justify-between items-center flex-wrap gap-3 mb-5">

                    <h2 className="text-xl font-bold">
                        Recent Fuel Orders
                    </h2>

                    <button
                        onClick={fetchOrders}
                        className="bg-slate-800 text-white px-4 py-2 rounded hover:bg-slate-700"
                    >
                        Refresh
                    </button>

                </div>

                {loading ? (
                    <p className="text-gray-500">Loading orders...</p>
                ) : fuelOrders.length === 0 ? (
                    <p className="text-gray-500">
                        No fuel orders available yet.
                    </p>
                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left border-collapse">

                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Fuel Type</th>
                                    <th className="p-3">Quantity</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentOrders.map((order) => (

                                    <tr key={order._id} className="border-b">

                                        <td className="p-3">
                                            {order.customerName}
                                        </td>

                                        <td className="p-3">
                                            {order.fuelType}
                                        </td>

                                        <td className="p-3">
                                            {order.quantity} Litres
                                        </td>

                                        <td className="p-3">
                                            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                                                {order.status || "Not specified"}
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

            {/* System Information */}
            <div className="bg-white p-6 rounded-xl shadow">

                <h2 className="text-xl font-bold mb-3">
                    About Our System
                </h2>

                <p className="text-gray-600 leading-7">
                    Emergency Fuel Delivery is designed to help customers
                    request fuel during emergencies. Suppliers can manage
                    fuel availability, while managers can monitor customer
                    requests and fuel deliveries. Our AI chatbot also
                    provides quick assistance.
                </p>

            </div>

        </div>
    );
};

export default Dashboard;
