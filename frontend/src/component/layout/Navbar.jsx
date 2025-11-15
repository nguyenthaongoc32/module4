import React, { useState, useContext } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const { user, logout } = useContext(AuthContext);

  // Active link styles
  const activeClass = "text-blue-600 font-bold";
  const normalClass = "text-gray-600 hover:text-blue-600 font-medium";

  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <NavLink to="/">
            <img
              src="/logo.png"
              className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg"
            />
          </NavLink>
          <span className="font-semibold text-lg">Crypto Planet</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/market"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
          >
            Market
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
          >
            Watchlist
          </NavLink>
          <NavLink
            to="/portfolio"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
          >
            Portfolio
          </NavLink>
          <NavLink
            to="/wallet"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
          >
            Wallet
          </NavLink>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          {!user && (
            <>
              <NavLink
                to="/login"
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm"
              >
                Sign in
              </NavLink>
              <NavLink
                to="/register"
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-sm"
              >
                Register
              </NavLink>
            </>
          )}
          {user && (
            <div className="relative">
              <button
                onClick={() => setDropdown(!dropdown)}
                className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg"
              >
                {user.fullName?.charAt(0).toUpperCase()}
              </button>

              {dropdown && (
                <div className="absolute right-0 mt-3 bg-white shadow-lg rounded-lg w-40 py-2 text-gray-700 z-[9999]">
                  <NavLink
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setDropdown(false)}
                  >
                    Profile
                  </NavLink>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu size={26} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <span className="text-lg font-semibold">Menu</span>
          <button onClick={() => setOpen(false)}>
            <X size={26} />
          </button>
        </div>

        <div className="flex flex-col p-4 text-gray-700 gap-4">
          <NavLink
            to="/market"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
            onClick={() => setOpen(false)}
          >
            Market
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
            onClick={() => setOpen(false)}
          >
            Watchlist
          </NavLink>
          <NavLink
            to="/portfolio"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
            onClick={() => setOpen(false)}
          >
            Portfolio
          </NavLink>
          <NavLink
            to="/learn"
            className={({ isActive }) => (isActive ? activeClass : normalClass)}
            onClick={() => setOpen(false)}
          >
            Learn
          </NavLink>

          <div className="border-t pt-4 flex flex-col gap-3 mt-3">
            {!user && (
              <>
                <NavLink
                  to="/login"
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </NavLink>
                <NavLink
                  to="/register"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-sm"
                  onClick={() => setOpen(false)}
                >
                  Register
                </NavLink>
              </>
            )}
            {user && (
              <>
                <NavLink
                  to="/profile"
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm"
                  onClick={() => setOpen(false)}
                >
                  Profile
                </NavLink>
                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
