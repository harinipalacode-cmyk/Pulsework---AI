
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-slate-800 text-white p-5 flex flex-col">

      <h2 className="font-bold text-xl">Menu</h2>

      <Link to="/dashboard" className="mt-3 hover:text-orange-400">Dashboard </Link>

      <Link to="/fuelorders" className="mt-3 hover:text-orange-400"> Fuel Orders</Link>

      <Link to="/myrequests" className="mt-3 hover:text-orange-400">My Requests</Link>

      <Link to="/trackdelivery" className="mt-3 hover:text-orange-400">Track Delivery</Link>

      <Link to="/settings" className="mt-3 hover:text-orange-400">Settings</Link>

      <Link to="/login" className="mt-3 hover:text-orange-400"> Login</Link>

      <Link to="/register" className="mt-3 hover:text-orange-400">Register</Link>

      <Link to="/chatbot" className="mt-3 hover:text-orange-400">Chatbot</Link>

    </div>
  )
}

export default Sidebar
