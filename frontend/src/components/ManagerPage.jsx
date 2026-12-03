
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
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">Manager Dashboard</h1>

      {/* Customer Details */}
      <div className="bg-white p-5 rounded shadow mb-6">
        <h2 className="text-xl font-bold text-blue-600 mb-4">
          Customer Details ({customers.length})
        </h2>

        {customers.length === 0 ? (
          <p>No customer forms submitted yet.</p>
        ) : (
          customers.map((customer, index) => (
            <div key={`${customer.email || 'customer'}-${index}`} className="border rounded p-4 mb-3">
              <p><b>Name:</b> {customer.name}</p>
              <p><b>Email:</b> {customer.email}</p>
              <p><b>Phone:</b> {customer.phone}</p>
              <p><b>Fuel:</b> {customer.fuel}</p>
              <p><b>Quantity:</b> {customer.quantity} Litres</p>
              <p><b>Address:</b> {customer.address}</p>
            </div>
          ))
        )}
      </div>

      {/* Supplier Details */}
      <div className="bg-white p-5 rounded shadow mb-6">
        <h2 className="text-xl font-bold text-green-600 mb-4">
          Supplier Details ({supplierData.length})
        </h2>

        {supplierData.length === 0 ? (
          <p>No supplier forms submitted yet.</p>
        ) : (
          supplierData.map((supplier, index) => (
            <div key={`${supplier.email || 'supplier'}-${index}`} className="border rounded p-4 mb-3">
              <p><b>Name:</b> {supplier.name}</p>
              <p><b>Email:</b> {supplier.email}</p>
              <p><b>Phone:</b> {supplier.phone}</p>
              <p><b>Fuel:</b> {supplier.fuel}</p>
              <p><b>Quantity:</b> {supplier.quantity} Litres</p>
              <p><b>Location:</b> {supplier.location}</p>
            </div>
          ))
        )}
      </div>

      {/* Manager GET, POST, PUT */}
      <div className="bg-white p-5 rounded shadow">

        <h2 className="text-xl font-bold text-purple-600 mb-4">
          Manager Management
        </h2>

        {/* GET */}
        <button
          onClick={getSuppliers}
          className="bg-blue-500 text-white p-2 rounded mb-4"
        >
          GET - View Suppliers
        </button>

        {showData && (
          <p className="mb-4 text-blue-600">
            Total Suppliers: {supplierData.length}
          </p>
        )}

        {message && (
          <p className="mb-4 text-purple-600">{message}</p>
        )}

        {/* Input Fields */}
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        />

        <input
          type="text"
          placeholder="Enter phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        />

        <select
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          className="border p-2 rounded w-full mb-3"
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
          className="border p-2 rounded w-full mb-3"
        />

        <input
          type="text"
          placeholder="Enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        />

        {/* POST and PUT */}
        {editIndex === null ? (
          <button
            onClick={addSupplier}
            className="bg-green-500 text-white p-2 rounded"
          >
            POST - Add Supplier
          </button>
        ) : (
          <button
            onClick={updateSupplier}
            className="bg-yellow-500 text-white p-2 rounded"
          >
            PUT - Update Supplier
          </button>
        )}

        {/* Supplier List for Edit */}
        {supplierData.map((supplier, index) => (
          <div key={index} className="border rounded p-3 mt-4">
            <p>{supplier.name} - {supplier.email}</p>

            <button
              onClick={() => editSupplier(supplier, index)}
              className="bg-gray-700 text-white p-2 rounded mt-2"
            >
              Edit
            </button>
          </div>
        ))}

      </div>
    </div>
  )
}

export default ManagerPage
