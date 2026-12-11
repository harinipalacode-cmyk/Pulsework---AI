
import { useState, useEffect } from 'react'
import { z } from 'zod'
import {
  getFuelOrders,
  updateDeliveryStatus
} from '../services/Fuel'

const supplierSchema = z.object({
  name: z.string().min(3, "Name must contain 3 characters"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone must contain at least 10 digits"),
  fuel: z.string().min(1, "Select fuel"),
  quantity: z.coerce.number().positive("Enter a valid quantity"),
  location: z.string().min(5, "Enter supplier location")
})

const SupplierPage = ({ onSubmitData }) => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    fuel: '',
    quantity: '',
    location: ''
  })

  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})

  // Fuel order states
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [orderMessage, setOrderMessage] = useState('')

  // Fetch available fuel orders
  const fetchOrders = async () => {
    try {
      setLoading(true)
      setOrderMessage('')

      const data = await getFuelOrders()

      setOrders(
        Array.isArray(data)
          ? data
          : data.orders || []
      )

    } catch (error) {
      setOrderMessage(
        error.response?.data?.message || "Unable to fetch fuel orders"
      )
    } finally {
      setLoading(false)
    }
  }

  // Initial fuel orders loading
  useEffect(() => {
    let isMounted = true

    const loadOrders = async () => {
      try {
        const data = await getFuelOrders()

        if (isMounted) {
          setOrders(
            Array.isArray(data)
              ? data
              : data.orders || []
          )
        }
      } catch (error) {
        if (isMounted) {
          setOrderMessage(
            error.response?.data?.message || "Unable to fetch fuel orders"
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadOrders()

    return () => {
      isMounted = false
    }
  }, [])

  // Update delivery status
  const handleStatusChange = async (id, status) => {
    try {
      setOrderMessage('')

      await updateDeliveryStatus(id, status)

      setOrderMessage('Delivery status updated successfully!')

      fetchOrders()

    } catch (error) {
      setOrderMessage(
        error.response?.data?.message || "Unable to update delivery status"
      )
    }
  }

  useEffect(() => {
    console.log("Supplier form changed")
  }, [form])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const result = supplierSchema.safeParse(form)

    if (!result.success) {
      const newErrors = {}

      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message
      })

      setErrors(newErrors)
      setMessage('')
    } else {
      setErrors({})
      setMessage('Supplier details submitted successfully!')

      console.log(result.data)

      onSubmitData(result.data)

      setForm({
        name: '',
        email: '',
        phone: '',
        fuel: '',
        quantity: '',
        location: ''
      })
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold text-slate-800">
            Supplier Details
          </h1>

          <p className="text-gray-500 mt-2">
            Register your fuel supply details and manage fuel deliveries.
          </p>
        </div>

        {/* Supplier Registration */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">

          <div className="bg-slate-800 text-white p-6">
            <h2 className="text-xl font-bold">
              ⛽ Supplier Registration
            </h2>

            <p className="text-gray-300 text-sm mt-2">
              Enter your contact and fuel availability details.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Supplier Name */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Supplier Name
                </label>

                <input
                  name="name"
                  placeholder="Enter supplier name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Email Address
                </label>

                <input
                  name="email"
                  type="email"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Phone Number
                </label>

                <input
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Fuel Type */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Fuel Type
                </label>

                <select
                  name="fuel"
                  value={form.fuel}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="">Select Fuel</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                </select>

                {errors.fuel && (
                  <p className="text-red-500 text-sm mt-1">{errors.fuel}</p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Available Quantity (Litres)
                </label>

                <input
                  name="quantity"
                  type="number"
                  min="0"
                  placeholder="Enter available quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.quantity && (
                  <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Supplier Location
                </label>

                <textarea
                  name="location"
                  placeholder="Enter supplier location"
                  value={form.location}
                  onChange={handleChange}
                  rows="3"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.location && (
                  <p className="text-red-500 text-sm mt-1">{errors.location}</p>
                )}
              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold p-3 rounded-lg mt-7 transition"
            >
              Submit Supplier Details
            </button>

            {message && (
              <p className="text-green-600 text-center font-semibold mt-4">
                {message}
              </p>
            )}

          </form>
        </div>

        {/* Available Fuel Orders */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-slate-800 text-white p-6 flex justify-between items-center gap-3">
            <div>
              <h2 className="text-xl font-bold">
                🚚 Available Fuel Orders
              </h2>

              <p className="text-gray-300 text-sm mt-2">
                View customer orders and update delivery status.
              </p>
            </div>

            <button
              onClick={fetchOrders}
              className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg text-sm"
            >
              Refresh
            </button>
          </div>

          <div className="p-6">

            {orderMessage && (
              <p className="text-center text-blue-600 font-semibold mb-4">
                {orderMessage}
              </p>
            )}

            {loading ? (
              <p className="text-center text-gray-500">
                Loading fuel orders...
              </p>
            ) : orders.length === 0 ? (
              <p className="text-center text-gray-500">
                No fuel orders available.
              </p>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full text-left border-collapse">

                  <thead>
                    <tr className="bg-slate-100 text-slate-700">
                      <th className="p-3">Customer</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Fuel</th>
                      <th className="p-3">Quantity</th>
                      <th className="p-3">Address</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Update Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="border-b">

                        <td className="p-3">{order.customerName}</td>
                        <td className="p-3">{order.phone}</td>
                        <td className="p-3">{order.fuelType}</td>
                        <td className="p-3">{order.quantity} L</td>
                        <td className="p-3">{order.address}</td>

                        <td className="p-3 font-semibold">
                          {order.status || "Pending"}
                        </td>

                        <td className="p-3">
                          <select
                            value={order.status || "Pending"}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            className="border border-gray-300 rounded-lg p-2"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Accepted">Accepted</option>
                            <option value="Processing">Processing</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </td>

                      </tr>
                    ))}
                  </tbody>

                </table>

              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}

export default SupplierPage
