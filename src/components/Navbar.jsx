
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
const Navbar = () => {
    const { totalItems } = useCart();
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Sky<span className="text-gray-900">Mart.</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-5 py-3 bg-gray-100 rounded-l-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="bg-blue-600 text-white px-6 rounded-r-lg hover:bg-blue-700 transition">
            Search
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-7 text-gray-700 font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-blue-600" : "hover:text-blue-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "text-blue-600" : "hover:text-blue-600"
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-blue-600" : "hover:text-blue-600"
            }
          >
            About
          </NavLink>

          {/* Cart */}
       <Link to="/cart" className="relative text-gray-700 hover:text-blue-600">
  🛒 Cart

  {totalItems > 0 && (
    <span className="ml-1 bg-blue-600 text-white text-xs rounded-full px-2 py-1">
      {totalItems}
    </span>
  )}
</Link>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
