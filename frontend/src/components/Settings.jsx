
import { useState, useEffect } from 'react'

const Settings = () => {
  const [name, setName] = useState('User')
  const [email, setEmail] = useState('user@gmail.com')
  const [notifications, setNotifications] = useState(true)

  useEffect(() => {
    console.log('Settings updated')
  }, [name, email, notifications])

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Settings
        </h1>
        <p className="text-gray-500 mt-2">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-xl shadow p-6 max-w-3xl mb-6">

        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Profile Information
        </h2>

        <p className="text-gray-500 text-sm mb-6">
          Update your personal details
        </p>

        <label className="block font-semibold mb-2">
          Full Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <label className="block font-semibold mb-2">
          Email Address
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-xl shadow p-6 max-w-3xl mb-6">

        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Notifications
        </h2>

        <p className="text-gray-500 text-sm mb-5">
          Manage your notification preferences
        </p>

        <div className="flex justify-between items-center">

          <div>
            <h3 className="font-semibold text-slate-700">
              Enable Notifications
            </h3>
            <p className="text-gray-500 text-sm">
              Receive updates about your fuel orders
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-orange-500 cursor-pointer"
          />

        </div>

      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg shadow"
      >
        Save Settings
      </button>

    </div>
  )
}

export default Settings
