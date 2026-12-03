
import { Link } from 'react-router-dom'

const Sidebar = () => {

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Fuel Orders', path: '/fuelorders' },
        { name: 'My Requests', path: '/myrequests' },
        { name: 'Track Delivery', path: '/trackdelivery' },
        { name: 'Settings', path: '/settings' },
        { name: 'Login', path: '/login' },
        { name: 'Register', path: '/register' }
    ]

    return (
        <div className="bg-slate-800 text-white w-64 min-h-screen p-5">

            <h2 className="text-xl font-bold mb-6">Menu</h2>

            {menuItems.map((item) => (
                <Link
                    key={item.name}
                    to={item.path}
                    className="block w-full text-left py-3 px-2 hover:bg-slate-700 rounded"
                >
                    {item.name}
                </Link>
            ))}

        </div>
    )
}

export default Sidebar
