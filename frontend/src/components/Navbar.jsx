
import { Link, useNavigate } from 'react-router-dom'
import { logoutUser } from '../services/Fuel'
import socket from '../services/socket'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logoutUser()

      socket.disconnect()

      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Logout failed:', error)
      alert('Unable to logout. Please try again.')
    }
  }

  return (
    <nav className="bg-slate-900 text-white shadow-lg px-6 py-4 flex justify-between items-center flex-wrap gap-4">

      {/* Logo and Title */}
      <Link to="/home" className="flex items-center gap-3">
        <div className="bg-orange-500 p-2 rounded-lg text-xl">
          ⛽
        </div>

        <h1 className="text-xl md:text-2xl font-bold">
          Emergency <span className="text-orange-500">Fuel Delivery</span>
        </h1>
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-2 flex-wrap items-center">

        <Link to="/home" className="px-4 py-2 rounded-lg hover:bg-orange-500 transition">
          Home
        </Link>

        <Link to="/customer" className="px-4 py-2 rounded-lg hover:bg-orange-500 transition">
          Customer
        </Link>

        <Link to="/supplier" className="px-4 py-2 rounded-lg hover:bg-orange-500 transition">
          Supplier
        </Link>

        <Link to="/manager" className="px-4 py-2 rounded-lg hover:bg-orange-500 transition">
          Manager
        </Link>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition font-semibold"
        >
          Logout
        </button>

      </div>
    </nav>
  )
}

export default Navbar
