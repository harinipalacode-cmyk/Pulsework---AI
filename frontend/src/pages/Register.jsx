
import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/Fuel";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerUser(form);

            alert(response.message);
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                {/* Heading */}
                <div className="text-center mb-7">
                    <div className="text-5xl mb-3">⛽</div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Create Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Register for Emergency Fuel Delivery
                    </p>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit}>

                    <label className="block font-semibold mb-2">
                        Full Name
                    </label>

                    <input
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <label className="block font-semibold mb-2">
                        Email Address
                    </label>

                    <input
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <label className="block font-semibold mb-2">
                        Phone Number
                    </label>

                    <input
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <label className="block font-semibold mb-2">
                        Password
                    </label>

                    <input
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />

                    <button
                        type="submit"
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold p-3 rounded-lg transition"
                    >
                        Create Account
                    </button>

                </form>

                {/* Login Link */}
                <p className="text-center text-gray-600 mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-orange-500 font-semibold hover:underline"
                    >
                        Login
                    </Link>
                </p>

                <p className="text-center text-gray-400 text-sm mt-5">
                    Emergency Fuel Delivery System
                </p>

            </div>
        </div>
    );
}

export default Register;
