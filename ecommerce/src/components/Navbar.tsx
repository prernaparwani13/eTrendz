import { Link } from "react-router-dom"
import { ShoppingCart, User, LogOut, Search } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"

interface NavbarProps {
  search: string
  setSearch: (search: string) => void
}

const Navbar = ({ search, setSearch }: NavbarProps) => {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="fixed top-0 left-0 w-full z-50 gradient-navbar">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center gap-8">

        {/* LOGO: Using Gradient Text for a "Vibrant" look */}
        <Link to="/" className="group flex items-center gap-2 transition-transform duration-200 hover:scale-105">
          <div className="h-9 w-9 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center">
             <span className="text-white font-black text-xl italic">eT</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
            eTrendz
          </span>
        </Link>

        {/* SEARCH: Modernized with a subtle icon and soft focus */}
        <div className="flex-1 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-slate-200 rounded-2xl outline-none text-slate-700 placeholder:text-slate-400 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-300 focus:bg-white transition-all duration-300 shadow-sm"
          />
        </div>

        {/* ACTIONS: Cleaner icons and vibrant indigo hover states */}
        <div className="flex items-center gap-6 text-slate-600 font-medium">

          <Link
            to="/cart"
            className="flex items-center gap-1.5 hover:text-indigo-600 relative transition-all duration-200 group"
          >
            <div className="p-2 rounded-full group-hover:bg-indigo-50 transition-colors">
              <ShoppingCart size={24} />
            </div>
            <span className="hidden lg:block">Cart</span>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 lg:right-8 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white animate-in zoom-in">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 py-1.5 px-3 bg-slate-100 rounded-full text-slate-700">
                <User size={20} className="text-slate-500" />
                <span className="text-sm font-semibold">{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 hover:text-rose-500 transition-colors duration-200"
              >
                <LogOut size={22} />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm hover:text-indigo-600 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="gradient-button text-sm px-5 py-2.5 rounded-xl"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar