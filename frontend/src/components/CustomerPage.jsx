
import { useState } from 'react'
import { z } from 'zod'

const customerSchema = z.object({
  name: z.string().min(3, "Name must contain 3 characters"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone must contain at least 10 digits"),
  address: z.string().min(5, "Enter your address")
})

const CustomerPage = ({ onSubmitData }) => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const result = customerSchema.safeParse(form)

    if (!result.success) {
      const newErrors = {}

      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message
      })

      setErrors(newErrors)
      setMessage('')
    } else {
      setErrors({})
      setMessage('Customer details submitted successfully!')

      console.log(result.data)

      onSubmitData(result.data)

      setForm({
        name: '',
        email: '',
        phone: '',
        address: ''
      })
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      <div className="max-w-4xl mx-auto">

        <div className="mb-7">
          <h1 className="text-3xl font-bold text-slate-800">
            Customer Management
          </h1>

          <p className="text-gray-500 mt-2">
            Register and manage customer information.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-slate-800 text-white p-6">
            <h2 className="text-xl font-bold">
              👤 Customer Registration
            </h2>

            <p className="text-gray-300 text-sm mt-2">
              Enter your personal and contact details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Customer Name */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Customer Name
                </label>

                <input
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name}
                  </p>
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
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email}
                  </p>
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
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="block font-semibold mb-2 text-slate-700">
                  Customer Address
                </label>

                <textarea
                  name="address"
                  placeholder="Enter your address"
                  value={form.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />

                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.address}
                  </p>
                )}
              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold p-3 rounded-lg mt-7 transition"
            >
              Register Customer
            </button>

            {message && (
              <p className="text-green-600 text-center font-semibold mt-4">
                {message}
              </p>
            )}

          </form>
        </div>
      </div>
    </div>
  )
}

export default CustomerPage
