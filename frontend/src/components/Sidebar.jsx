
import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const links = [
        { path: "/dashboard", name: "Dashboard", icon: "📊" },
        { path: "/fuelorders", name: "Fuel Orders", icon: "⛽" },
        { path: "/myrequests", name: "My Requests", icon: "📋" },
        { path: "/trackdelivery", name: "Track Delivery", icon: "🚚" },
        { path: "/settings", name: "Settings", icon: "⚙️" },
        { path: "/chatbot", name: "AI Chatbot", icon: "🤖" }
    ];

    return (
        <aside className="w-full md:w-64 md:min-h-screen md:shrink-0 bg-slate-900 text-white p-5">

            <h2 className="text-xl font-bold mb-8 text-orange-500">
                MENU
            </h2>

            {/* Main Navigation */}
            <nav className="flex flex-row flex-wrap md:flex-col gap-3">

                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `px-4 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                                isActive
                                    ? "bg-orange-500 text-white shadow-md"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-orange-400"
                            }`
                        }
                    >
                        <span className="text-lg">{link.icon}</span>
                        <span>{link.name}</span>
                    </NavLink>
                ))}

            </nav>

            {/* Login and Register */}
            <div className="border-t border-slate-700 mt-8 pt-6 flex flex-row flex-wrap gap-5 md:flex-col">

                <NavLink
                    to="/login"
                    className={({ isActive }) =>
                        `transition ${
                            isActive
                                ? "text-orange-500 font-bold"
                                : "text-slate-300 hover:text-orange-400"
                        }`
                    }
                >
                    Login
                </NavLink>

                <NavLink
                    to="/register"
                    className={({ isActive }) =>
                        `transition ${
                            isActive
                                ? "text-orange-500 font-bold"
                                : "text-slate-300 hover:text-orange-400"
                        }`
                    }
                >
                    Register
                </NavLink>

            </div>

        </aside>
    );
};

export default Sidebar;
