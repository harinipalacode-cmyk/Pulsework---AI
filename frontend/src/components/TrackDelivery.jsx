
const TrackDelivery = () => {

    const deliveries = [
        {
            id: 101,
            fuel: "Petrol",
            location: "Pollachi",
            status: "On the Way"
        },
        {
            id: 102,
            fuel: "Diesel",
            location: "Coimbatore",
            status: "Delivered"
        },
        {
            id: 103,
            fuel: "Petrol",
            location: "Tiruppur",
            status: "Preparing"
        }
    ];

    // Calculate delivery counts
    const totalDeliveries = deliveries.length;

    const preparing = deliveries.filter(
        (delivery) => delivery.status === "Preparing"
    ).length;

    const onTheWay = deliveries.filter(
        (delivery) => delivery.status === "On the Way"
    ).length;

    const delivered = deliveries.filter(
        (delivery) => delivery.status === "Delivered"
    ).length;

    // Get progress based on delivery status
    const getProgress = (status) => {
        if (status === "Preparing") return 25;
        if (status === "On the Way") return 75;
        if (status === "Delivered") return 100;
        return 0;
    };

    return (
        <div className="bg-gray-100 min-h-screen p-4 md:p-8">

            {/* Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    Track Delivery
                </h1>

                <p className="text-gray-500 mt-2">
                    Monitor your fuel delivery progress and status.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Total Deliveries</p>
                    <h2 className="text-3xl font-bold text-blue-600 mt-2">
                        {totalDeliveries}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Preparing</p>
                    <h2 className="text-3xl font-bold text-orange-500 mt-2">
                        {preparing}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">On the Way</p>
                    <h2 className="text-3xl font-bold text-purple-600 mt-2">
                        {onTheWay}
                    </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow">
                    <p className="text-gray-500">Delivered</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {delivered}
                    </h2>
                </div>

            </div>

            {/* Delivery Cards */}
            <h2 className="text-xl font-bold text-slate-800 mb-5">
                Delivery Details
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {deliveries.map((delivery) => {

                    const progress = getProgress(delivery.status);

                    return (

                        <div
                            key={delivery.id}
                            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                        >

                            {/* Card Heading */}
                            <div className="flex justify-between items-center mb-5 flex-wrap gap-2">

                                <div>
                                    <h3 className="text-xl font-bold text-slate-800">
                                        Delivery #{delivery.id}
                                    </h3>

                                    <p className="text-gray-500 text-sm mt-1">
                                        Emergency Fuel Order
                                    </p>
                                </div>

                                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                    delivery.status === "Delivered"
                                        ? "bg-green-100 text-green-700"
                                        : delivery.status === "On the Way"
                                        ? "bg-purple-100 text-purple-700"
                                        : "bg-orange-100 text-orange-700"
                                }`}>
                                    {delivery.status}
                                </span>

                            </div>

                            {/* Delivery Information */}
                            <div className="grid grid-cols-2 gap-4 mb-6">

                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-gray-500 text-sm">
                                        Fuel Type
                                    </p>

                                    <p className="font-bold text-slate-800 mt-1">
                                        {delivery.fuel}
                                    </p>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-gray-500 text-sm">
                                        Delivery Location
                                    </p>

                                    <p className="font-bold text-slate-800 mt-1">
                                        {delivery.location}
                                    </p>
                                </div>

                            </div>

                            {/* Progress Bar */}
                            <div className="mb-4">

                                <div className="flex justify-between mb-2">
                                    <p className="font-semibold text-slate-700">
                                        Delivery Progress
                                    </p>

                                    <p className="font-bold text-orange-600">
                                        {progress}%
                                    </p>
                                </div>

                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                        className="bg-orange-500 h-3 rounded-full transition-all"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>

                            </div>

                            {/* Delivery Timeline */}
                            <div className="border-t pt-5 mt-5">

                                <h4 className="font-bold text-slate-800 mb-4">
                                    Delivery Timeline
                                </h4>

                                <div className="space-y-4">

                                    <div className="flex items-center gap-3">
                                        <span className="w-4 h-4 rounded-full bg-green-500"></span>
                                        <p className="text-gray-700">
                                            Order Placed
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className={`w-4 h-4 rounded-full ${
                                            progress >= 25
                                                ? "bg-green-500"
                                                : "bg-gray-300"
                                        }`}></span>
                                        <p className="text-gray-700">
                                            Preparing Fuel
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className={`w-4 h-4 rounded-full ${
                                            progress >= 75
                                                ? "bg-green-500"
                                                : "bg-gray-300"
                                        }`}></span>
                                        <p className="text-gray-700">
                                            Out for Delivery
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className={`w-4 h-4 rounded-full ${
                                            progress === 100
                                                ? "bg-green-500"
                                                : "bg-gray-300"
                                        }`}></span>
                                        <p className="text-gray-700">
                                            Delivered
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    );
                })}

            </div>

        </div>
    );
};

export default TrackDelivery;
