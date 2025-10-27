import React from 'react';
import { GiPalmTree } from 'react-icons/gi';
import { Link, NavLink } from 'react-router';
import "./Navbar.css"

const Navbar = () => {
  return (
    <nav className="bg-base-100 shadow-sm px-5 sticky top-0 z-50">
      <div className="navbar max-w-9xl mx-auto">
        {/* Left Section - Logo */}
        <div className="navbar-start">
          {/* Mobile Dropdown */}
          <div className="dropdown lg:hidden">
            <button tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/" className="font-semibold text-[#354e33] font-mono">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/plants" className="font-semibold text-[#354e33] font-mono">
                  Plants
                </NavLink>
              </li>
              <li>
                <NavLink to="/myProfile" className="font-semibold text-[#354e33] font-mono">
                  My Profile
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <GiPalmTree className="md:text-3xl text-xl text-green-800" />
            <span className="md:text-2xl text-xl font-bold text-black font-mono">PLANTOPIA</span>
          </NavLink>
        </div>

        {/* Center Section - Menu (hidden on small screens) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/" className='text-lg font-semibold mx-3 text-[#354e33]'>HOME</NavLink>
            </li>
            <li>
              <NavLink to="/plants" className='text-lg font-semibold mx-3 text-[#354e33]' >PLANTS</NavLink>
            </li>
            <li>
              <NavLink to="/myProfile" className='text-lg font-semibold mx-3 text-[#354e33]'>MY PROFILE</NavLink>
            </li>
          </ul>
        </div>

        {/* Right Section - Buttons */}
        <div className="navbar-end gap-3">
          <Link className="log btn btn-outline border-green-700 text-green-800 hover:bg-green-700 hover:text-white">
            Log In
          </Link>
          <Link className="sign btn btn-outline border-green-700 text-green-800 hover:bg-green-700 hover:text-white">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
