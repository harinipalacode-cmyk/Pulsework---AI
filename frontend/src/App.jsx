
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

import { Routes, Route, useLocation } from 'react-router-dom'
import { useState } from 'react'

const App = () => {

    const [customers, setCustomers] = useState([])
    const [suppliers, setSuppliers] = useState([])

    const location = useLocation()

    // Hide Navbar and Sidebar on Login and Register pages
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

                            <Route path="/" element={<Home />} />

                            <Route path="/dashboard" element={<Dashboard />} />

                            <Route path="/fuelorders" element={<FuelOrders />} />

                            <Route path="/myrequests" element={<MyRequests />} />

                            <Route path="/trackdelivery" element={<TrackDelivery />} />

                            <Route path="/settings" element={<Settings />} />

                            <Route path="/chatbot" element={<Chatbot />} />

                            <Route
                                path="/customer"
                                element={
                                    <CustomerPage
                                        onSubmitData={(data) =>
                                            setCustomers((current) => [...current, data])
                                        }
                                    />
                                }
                            />

                            <Route
                                path="/supplier"
                                element={
                                    <SupplierPage
                                        onSubmitData={(data) =>
                                            setSuppliers((current) => [...current, data])
                                        }
                                    />
                                }
                            />

                            <Route
                                path="/manager"
                                element={
                                    <ManagerPage
                                        customers={customers}
                                        suppliers={suppliers}
                                    />
                                }
                            />

                            <Route path="/register" element={<Register />} />

                            <Route path="/login" element={<Login />} />

                        </Routes>

                    </div>

                    {!authPage && <Footer />}

                </main>

            </div>

        </div>
    )
}

export default App
