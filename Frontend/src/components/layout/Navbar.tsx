import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-md">
            🎉
          </div>
          <span className="text-xl md:text-2xl font-black text-slate-900">
            PIXEL CRAFT MEMORIES
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-600 transition">
            About Us
          </Link>
          <Link to="/blog" className="hover:text-blue-600 transition">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-blue-600 transition">
            Contact Us
          </Link>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Link to="/login">
            <button className="px-5 py-2 rounded-full text-sm font-semibold text-slate-700 border border-slate-300 bg-white hover:bg-slate-50 transition">
              Login
            </button>
          </Link>

          <button className="px-6 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg transition">
            Book Event
          </button>
        </div>

      </div>
    </header>
  )
}