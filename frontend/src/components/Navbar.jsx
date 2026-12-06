import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center flex-wrap">

      <h1 className="text-2xl font-bold text-orange-600">
        Emergency Fuel Delivery
      </h1>

      <div className="flex gap-4 flex-wrap">

        <Link to="/" className="hover:text-orange-600">Home</Link>

        <Link to="/customer" className="hover:text-orange-600">Customer</Link>

        <Link to="/supplier" className="hover:text-orange-600">Supplier</Link>

        <Link to="/manager" className="hover:text-orange-600">Manager</Link>
        
      </div>

    </div>
  )
}

export default Navbar