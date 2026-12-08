
import { useState } from 'react'
import axios from 'axios'

const API = 'https://jsonplaceholder.typicode.com/posts'

const ManagerPage = ({ customers = [], suppliers = [] }) => {

  const [supplierData, setSupplierData] = useState(suppliers)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [fuel, setFuel] = useState('')
  const [quantity, setQuantity] = useState('')
  const [location, setLocation] = useState('')
  const [editIndex, setEditIndex] = useState(null)
  const [showData, setShowData] = useState(false)
  const [message, setMessage] = useState('')

  // GET - Fetch data using Axios
  const getSuppliers = async () => {
    try {
      const response = await axios.get(API)

      setShowData(true)
      setMessage('GET request successful! Status: ' + response.status)
    } catch {
      setMessage('GET request failed')
    }
  }

  // POST - Add supplier using Axios
  const addSupplier = async () => {
    if (!name || !email || !phone || !fuel || !quantity || !location) {
      alert('Please fill all fields')
      return
    }

    const newSupplier = {
      name, email, phone, fuel, quantity, location
    }

    try {
      const response = await axios.post(API, newSupplier)

      setSupplierData([...supplierData, newSupplier])
      clearForm()

      setMessage('POST successful! Status: ' + response.status)
    } catch {
      setMessage('POST request failed')
    }
  }

  // PUT - Update supplier using Axios
  const updateSupplier = async () => {
    const updatedSupplier = {
      name, email, phone, fuel, quantity, location
    }

    try {
      const response = await axios.put(
        API + '/' + (editIndex + 1),
        updatedSupplier
      )

      const updatedData = [...supplierData]
      updatedData[editIndex] = updatedSupplier

      setSupplierData(updatedData)
      setEditIndex(null)
      clearForm()

      setMessage('PUT successful! Status: ' + response.status)
    } catch {
      setMessage('PUT request failed')
    }
  }

  // Edit supplier
  const editSupplier = (supplier, index) => {
    setName(supplier.name)
    setEmail(supplier.email)
    setPhone(supplier.phone)
    setFuel(supplier.fuel)
    setQuantity(supplier.quantity)
    setLocation(supplier.location)
    setEditIndex(index)
  }

  // Clear form
  const clearForm = () => {
    setName('')
    setEmail('')
    setPhone('')
    setFuel('')
    setQuantity('')
    setLocation('')
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Manager Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage customer requests and supplier information.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500 font-medium">
              Total Customers
            </p>

            <h2 className="text-3xl font-bold text-orange-500 mt-2">
              {customers.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500 font-medium">
              Total Suppliers
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {supplierData.length}
            </h2>
          </div>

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
              <table className="w-full text-left min-w-[700px]">

                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Fuel</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Address</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((customer, index) => (
                    <tr key={`${customer.email || 'customer'}-${index}`} className="border-b hover:bg-gray-50">
                      <td className="p-3">{customer.name}</td>
                      <td className="p-3">{customer.email}</td>
                      <td className="p-3">{customer.phone}</td>
                      <td className="p-3">{customer.fuel}</td>
                      <td className="p-3">{customer.quantity} L</td>
                      <td className="p-3">{customer.address}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        {/* Supplier Details */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

          <div className="flex justify-between items-center flex-wrap gap-3 mb-5">
            <h2 className="text-xl font-bold text-slate-800">
              Supplier Details
            </h2>

            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              {supplierData.length} Suppliers
            </span>
          </div>

          {supplierData.length === 0 ? (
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
                  {supplierData.map((supplier, index) => (
                    <tr key={`${supplier.email || 'supplier'}-${index}`} className="border-b hover:bg-gray-50">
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

        {/* Manager Management */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Manager Management
          </h2>

          <p className="text-gray-500 mb-6">
            Perform GET, POST and PUT operations using Axios.
          </p>

          {/* GET */}
          <button
            onClick={getSuppliers}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg mb-5"
          >
            GET - View Suppliers
          </button>

          {showData && (
            <p className="text-blue-600 mb-4">
              Total Suppliers: {supplierData.length}
            </p>
          )}

          {/* Message */}
          {message && (
            <p className="bg-orange-50 text-orange-700 p-3 rounded-lg mb-5">
              {message}
            </p>
          )}

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-3 rounded-lg"
            />

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Enter phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-3 rounded-lg"
            />

            <select
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className="border p-3 rounded-lg"
            >
              <option value="">Select fuel</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
            </select>

            <input
              type="number"
              placeholder="Quantity in litres"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Enter location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border p-3 rounded-lg"
            />

          </div>

          {/* POST and PUT */}
          <div className="flex flex-wrap gap-3 mt-5">

            {editIndex === null ? (
              <button
                onClick={addSupplier}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
              >
                POST - Add Supplier
              </button>
            ) : (
              <button
                onClick={updateSupplier}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg"
              >
                PUT - Update Supplier
              </button>
            )}

            {editIndex !== null && (
              <button
                onClick={() => {
                  setEditIndex(null)
                  clearForm()
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}

          </div>

          {/* Edit Supplier List */}
          <div className="mt-8">

            <h3 className="font-bold text-lg text-slate-800 mb-4">
              Edit Supplier Information
            </h3>

            {supplierData.map((supplier, index) => (
              <div
                key={`${supplier.email || 'supplier'}-${index}`}
                className="border rounded-lg p-4 mb-3 flex justify-between items-center flex-wrap gap-3"
              >

                <div>
                  <p className="font-semibold text-slate-800">
                    {supplier.name}
                  </p>

                  <p className="text-gray-500 text-sm">
                    {supplier.email}
                  </p>
                </div>

                <button
                  onClick={() => editSupplier(supplier, index)}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-lg"
                >
                  Edit
                </button>

              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  )
}

export default ManagerPage
