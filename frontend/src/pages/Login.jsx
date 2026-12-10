
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/Fuel";
import socket from "../services/socket";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await loginUser({
                email: email,
                password: password
            });

            // Connect Socket.IO after successful login
            socket.connect();

            alert(response.message || "Login successful!");

            // Navigate to Dashboard
            navigate("/home");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Invalid email or password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                <div className="text-center mb-8">
                    <div className="text-5xl mb-3">⛽</div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Login to your Fuel Delivery Account
                    </p>
                </div>

                <form onSubmit={handleLogin}>

                    <label className="block font-semibold mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mb-5"
                    />

                    <label className="block font-semibold mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg mb-6"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold p-3 rounded-lg"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-orange-500 font-semibold hover:underline"
                    >
                        Register
                    </Link>
                </p>

                <p className="text-center text-gray-400 text-sm mt-6">
                    Emergency Fuel Delivery System
                </p>

            </div>
        </div>
    );
}

export default Login;
