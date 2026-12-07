
import { Link } from 'react-router-dom'

const HomePage = () => {
    return (
        <div className="bg-gray-100 min-h-screen">

            {/* Hero Section */}
            <div className="bg-slate-800 text-white p-10 md:p-16 text-center">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    Emergency Fuel Delivery
                </h1>

                <p className="text-gray-300 text-lg mb-6">
                    Fast, Safe and Reliable Fuel Delivery at Your Location
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <Link
                        to="/customer"
                        className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold"
                    >
                        Request Fuel
                    </Link>

                    <Link
                        to="/dashboard"
                        className="bg-white text-slate-800 hover:bg-gray-200 px-6 py-3 rounded-lg font-semibold"
                    >
                        View Dashboard
                    </Link>
                </div>
            </div>

            {/* Services Section */}
            <div className="p-8 md:p-12">
                <h2 className="text-3xl font-bold text-center mb-8">
                    Our Services
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="bg-white p-6 rounded-xl shadow text-center">
                        <h3 className="text-xl font-bold text-orange-500 mb-3">
                            Emergency Fuel
                        </h3>
                        <p className="text-gray-600">
                            Request emergency petrol or diesel delivery whenever you need fuel.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow text-center">
                        <h3 className="text-xl font-bold text-orange-500 mb-3">
                            Delivery Tracking
                        </h3>
                        <p className="text-gray-600">
                            Track your fuel delivery and stay updated about your order.
                        </p>
                        <Link to="/trackdelivery" className="text-blue-600 mt-3 inline-block">
                            Track Delivery
                        </Link>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow text-center">
                        <h3 className="text-xl font-bold text-orange-500 mb-3">
                            AI Assistance
                        </h3>
                        <p className="text-gray-600">
                            Get quick assistance through our AI-powered chatbot.
                        </p>
                        <Link to="/chatbot" className="text-blue-600 mt-3 inline-block">
                            Chat Now
                        </Link>
                    </div>

                </div>
            </div>

            {/* Bottom Section */}
            <div className="bg-orange-500 text-white text-center p-8">
                <h2 className="text-2xl font-bold mb-3">
                    Need Fuel Urgently?
                </h2>

                <p className="mb-5">
                    We are here to help you get back on the road.
                </p>

                <Link
                    to="/customer"
                    className="bg-white text-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100"
                >
                    Get Fuel Now
                </Link>
            </div>

        </div>
    )
}

export default HomePage
