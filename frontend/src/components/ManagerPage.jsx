
import { useState, useEffect } from 'react'
import {
  getAllUsers,
  getOrderSummary
} from '../services/Fuel'

const ManagerPage = ({ customers = [], suppliers = [] }) => {

  const [users, setUsers] = useState([])

  const [summary, setSummary] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Fetch users and order summary
  const fetchManagerData = async () => {
    try {
      setLoading(true)
      setMessage('')

      const [userResponse, summaryResponse] = await Promise.all([
        getAllUsers(),
        getOrderSummary()
      ])

      setUsers(userResponse.users || [])
      setSummary(summaryResponse)

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to fetch manager dashboard data'
      )
    } finally {
      setLoading(false)
    }
  }

  // Initial data fetching
  useEffect(() => {
    let isMounted = true

    const loadManagerData = async () => {
      try {
        const [userResponse, summaryResponse] = await Promise.all([
          getAllUsers(),
          getOrderSummary()
        ])

        if (isMounted) {
          setUsers(userResponse.users || [])
          setSummary(summaryResponse)
        }

      } catch (error) {
        if (isMounted) {
          setMessage(
            error.response?.data?.message ||
            'Unable to fetch manager dashboard data'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadManagerData()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-8 flex justify-between items-center flex-wrap gap-4">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Manager Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor users, suppliers and fuel delivery orders.
            </p>
          </div>

          <button
            onClick={fetchManagerData}
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-5 py-3 rounded-lg"
          >
            {loading ? 'Loading...' : 'Refresh Dashboard'}
          </button>

        </div>

        {/* Error Message */}
        {message && (
          <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-6">
            {message}
          </p>
        )}

        {/* Order Summary */}
        <div className="mb-8">

          <h2 className="text-xl font-bold text-slate-800 mb-5">
            Order Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500 font-medium">
                Total Orders
              </p>

              <h2 className="text-3xl font-bold text-orange-500 mt-2">
                {summary.totalOrders}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500 font-medium">
                Pending Orders
              </p>

              <h2 className="text-3xl font-bold text-yellow-500 mt-2">
                {summary.pendingOrders}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500 font-medium">
                Delivered Orders
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {summary.deliveredOrders}
              </h2>
            </div>

          </div>
        </div>

        {/* Registered Users */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

          <div className="flex justify-between items-center flex-wrap gap-3 mb-5">

            <h2 className="text-xl font-bold text-slate-800">
              Registered Users and Suppliers
            </h2>

            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              {users.length} Accounts
            </span>

          </div>

          {loading ? (
            <p className="text-gray-500 text-center py-8">
              Loading registered users...
            </p>
          ) : users.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No registered users found.
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[650px]">

                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Role</th>
                  </tr>
                </thead>

                <tbody>

                  {users.map((user) => (
                    <tr key={user._id} className="border-b hover:bg-gray-50">

                      <td className="p-3">{user.name}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">{user.phone}</td>

                      <td className="p-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          user.role === 'manager'
                            ? 'bg-purple-100 text-purple-700'
                            : user.role === 'supplier'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {user.role}
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

        {/* Customer Details */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

          <div className="flex justify-between items-center flex-wrap gap-3 mb-5">

            <h2 className="text-xl font-bold text-slate-800">
              Customer Details
            </h2>

            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
              {customers.length} Customers
            </span>

          </div>

          {customers.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No customer forms submitted yet.
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[600px]">

                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Address</th>
                  </tr>
                </thead>

                <tbody>

                  {customers.map((customer, index) => (
                    <tr
                      key={`${customer.email || 'customer'}-${index}`}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-3">{customer.name}</td>
                      <td className="p-3">{customer.email}</td>
                      <td className="p-3">{customer.phone}</td>
                      <td className="p-3">{customer.address}</td>
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

        {/* Supplier Details */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <div className="flex justify-between items-center flex-wrap gap-3 mb-5">

            <h2 className="text-xl font-bold text-slate-800">
              Supplier Details
            </h2>

            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              {suppliers.length} Suppliers
            </span>

          </div>

          {suppliers.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No supplier forms submitted yet.
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[700px]">

                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Fuel</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Location</th>
                  </tr>
                </thead>

                <tbody>

                  {suppliers.map((supplier, index) => (
                    <tr
                      key={`${supplier.email || 'supplier'}-${index}`}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-3">{supplier.name}</td>
                      <td className="p-3">{supplier.email}</td>
                      <td className="p-3">{supplier.phone}</td>
                      <td className="p-3">{supplier.fuel}</td>
                      <td className="p-3">{supplier.quantity} L</td>
                      <td className="p-3">{supplier.location}</td>
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </div>
  )
}

export default ManagerPage
