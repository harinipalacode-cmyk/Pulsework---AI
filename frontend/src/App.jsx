
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

import Dashboard from './pages/Dashboard'
import FuelOrders from './components/FuelOrders'
import MyRequests from './components/MyRequests'
import TrackDelivery from './components/TrackDelivery'
import Settings from './components/Settings'

import Home from './pages/HomePage'
import CustomerPage from './components/CustomerPage'
import SupplierPage from './components/SupplierPage'
import ManagerPage from './components/ManagerPage'

import Register from './pages/Register'
import Login from './pages/Login'
import Chatbot from './components/chatbot'

import {
    Routes,
    Route,
    useLocation,
    Navigate
} from 'react-router-dom'

import { useState, useEffect } from 'react'
import axios from 'axios'

// Check whether the user is logged in
function ProtectedRoute({ children }) {

    const [isAuthenticated, setIsAuthenticated] = useState(null)

    useEffect(() => {

        const checkLogin = async () => {
            try {
                await axios.get(
                    "http://localhost:5001/api/FuelOrder/profile",
                    { withCredentials: true }
                )

                setIsAuthenticated(true)

            } catch (error) {
                setIsAuthenticated(false)
            }
        }

        checkLogin()

    }, [])

    if (isAuthenticated === null) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg font-semibold text-gray-600">
                    Checking login...
                </p>
            </div>
        )
    }

    return isAuthenticated
        ? children
        : <Navigate to="/login" replace />
}

const App = () => {

    const [customers, setCustomers] = useState([])
    const [suppliers, setSuppliers] = useState([])

    const location = useLocation()

    // Hide Navbar and Sidebar on authentication pages
    const authPage =
        location.pathname === '/login' ||
        location.pathname === '/register'

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">

            {!authPage && <Navbar />}

            <div className="flex flex-1">

                {!authPage && <Sidebar />}

                <main className="flex-1 min-w-0 flex flex-col">

                    <div className="flex-1">

                        <Routes>

                            {/* First page: Register */}
                            <Route
                                path="/"
                                element={<Navigate to="/register" replace />}
                            />

                            {/* Register page */}
                            <Route
                                path="/register"
                                element={<Register />}
                            />

                            {/* Login page */}
                            <Route
                                path="/login"
                                element={<Login />}
                            />

                            {/* Home page - Protected */}
                            <Route
                                path="/home"
                                element={
                                    <ProtectedRoute>
                                        <Home />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Dashboard */}
                            <Route
                                path="/dashboard"
                                element={
                                    <ProtectedRoute>
                                        <Dashboard />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Fuel Orders */}
                            <Route
                                path="/fuelorders"
                                element={
                                    <ProtectedRoute>
                                        <FuelOrders />
                                    </ProtectedRoute>
                                }
                            />

                            {/* My Requests */}
                            <Route
                                path="/myrequests"
                                element={
                                    <ProtectedRoute>
                                        <MyRequests />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Track Delivery */}
                            <Route
                                path="/trackdelivery"
                                element={
                                    <ProtectedRoute>
                                        <TrackDelivery />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Settings */}
                            <Route
                                path="/settings"
                                element={
                                    <ProtectedRoute>
                                        <Settings />
                                    </ProtectedRoute>
                                }
                            />

                            {/* AI Chatbot */}
                            <Route
                                path="/chatbot"
                                element={
                                    <ProtectedRoute>
                                        <Chatbot />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Customer */}
                            <Route
                                path="/customer"
                                element={
                                    <ProtectedRoute>
                                        <CustomerPage
                                            onSubmitData={(data) =>
                                                setCustomers((current) => [
                                                    ...current,
                                                    data
                                                ])
                                            }
                                        />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Supplier */}
                            <Route
                                path="/supplier"
                                element={
                                    <ProtectedRoute>
                                        <SupplierPage
                                            onSubmitData={(data) =>
                                                setSuppliers((current) => [
                                                    ...current,
                                                    data
                                                ])
                                            }
                                        />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Manager */}
                            <Route
                                path="/manager"
                                element={
                                    <ProtectedRoute>
                                        <ManagerPage
                                            customers={customers}
                                            suppliers={suppliers}
                                        />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Unknown URL */}
                            <Route
                                path="*"
                                element={<Navigate to="/register" replace />}
                            />

                        </Routes>

                    </div>

                    {!authPage && <Footer />}

                </main>

            </div>

        </div>
    )
}

export default App
