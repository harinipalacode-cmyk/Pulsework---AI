
import { useState } from "react";

const MyRequests = () => {

    const [requests] = useState([
        { id: 1, fuel: "Petrol", quantity: 10, status: "Approved" },
        { id: 2, fuel: "Diesel", quantity: 20, status: "Waiting" },
        { id: 3, fuel: "Petrol", quantity: 15, status: "Rejected" }
    ]);

    // Calculate request counts
    const totalRequests = requests.length;

    const approvedRequests = requests.filter(
        (request) => request.status === "Approved"
    ).length;

    const waitingRequests = requests.filter(
        (request) => request.status === "Waiting"
    ).length;

    const rejectedRequests = requests.filter(
        (request) => request.status === "Rejected"
    ).length;

    return (
        <div className="bg-gray-100 min-h-screen p-4 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    My Fuel Requests
                </h1>

                <p className="text-gray-500 mt-2">
                    View and monitor the status of your fuel requests.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Total Requests</p>
                    <h2 className="text-3xl font-bold text-blue-600 mt-2">
                        {totalRequests}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Approved</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {approvedRequests}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Waiting</p>
                    <h2 className="text-3xl font-bold text-orange-500 mt-2">
                        {waitingRequests}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Rejected</p>
                    <h2 className="text-3xl font-bold text-red-600 mt-2">
                        {rejectedRequests}
                    </h2>
                </div>

            </div>

            {/* Request List */}
            <div className="bg-white p-6 rounded-xl shadow">

                <h2 className="text-xl font-bold text-slate-800 mb-5">
                    Request Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {requests.map((request) => (

                        <div
                            key={request.id}
                            className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
                        >

                            <div className="flex justify-between items-center mb-4">

                                <h3 className="text-lg font-bold text-slate-800">
                                    Request #{request.id}
                                </h3>

                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                    request.status === "Approved"
                                        ? "bg-green-100 text-green-700"
                                        : request.status === "Waiting"
                                        ? "bg-orange-100 text-orange-700"
                                        : "bg-red-100 text-red-700"
                                }`}>
                                    {request.status}
                                </span>

                            </div>

                            <div className="space-y-3">

                                <div>
                                    <p className="text-gray-500 text-sm">
                                        Fuel Type
                                    </p>

                                    <p className="font-semibold text-slate-800">
                                        {request.fuel}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-gray-500 text-sm">
                                        Requested Quantity
                                    </p>

                                    <p className="font-semibold text-slate-800">
                                        {request.quantity} Litres
                                    </p>
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
};

export default MyRequests;
