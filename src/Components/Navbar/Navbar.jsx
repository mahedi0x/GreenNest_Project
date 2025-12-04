import React, { use } from 'react';
import { GiPalmTree } from 'react-icons/gi';
import { Link, NavLink } from 'react-router';
import "./Navbar.css"
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';

const Navbar = () => {
  const {user, SignOutUser, logOutToast} = use(AuthContext)
  const handleSignOut = () =>{
     
      SignOutUser()
      .then(() =>{
        logOutToast();
      })
      .catch(error =>{
          console.log(error.message);
      })
  }


  return (
    <nav className="md:px-5 sticky top-0 bg-white/30 backdrop-blur-md rounded-lg text-white z-10 ">
      <div className="navbar max-w-9xl mx-auto">
      
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} role="button" className="btn btn-ghost text-[#2e4a33] btn-circle">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/" className="font-semibold text-[#2e4a33] font-mono">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/plants" className="font-semibold text-[#2e4a33] font-mono">
                  Plants
                </NavLink>
              </li>
             
              <li>
                <NavLink to="/support" className="font-semibold text-[#2e4a33] font-mono">
                  Support
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="font-semibold text-[#2e4a33] font-mono">
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/myProfile" className="font-semibold text-[#2e4a33] font-mono">
                  My Profile
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <GiPalmTree className="md:text-3xl text-base text-green-800" />
            <span className="md:text-2xl text-base font-bold text-black font-mono">GreenNest</span>
          </NavLink>
        </div>

        {/* Center Section - Menu (hidden on small screens) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/" className='text-lg  mx-3 text-[#2e4a33] font-mono'>Home</NavLink>
            </li>
            <li>
              <NavLink to="/plants" className='text-lg  mx-3 text-[#2e4a33] font-mono' >Plants</NavLink>
            </li>
              <li>
                <NavLink to="/support" className="text-lg  text-[#2e4a33] font-mono">
                  Support
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-lg mx-3 text-[#2e4a33] font-mono">
                  Contact
                </NavLink>
              </li>
            <li>
              <NavLink to="/myProfile" className='text-lg mx-3 text-[#2e4a33] font-mono'>Profile </NavLink>
            </li>
          </ul>
        </div>

        {/* Right Section - Buttons */}
        <div className="button navbar-end gap-3">



 
   {   
   user ? 

   (<div className="dropdown dropdown-end px-1">
    <div
      tabIndex={0}
      role="button"
      className="tooltip tooltip-bottom" 
      // data-tip={user.email } 
    >
      <div title={user.email } className=" rounded-full border-2 border-[#2e4a33]" >
      
        <img
          className="w-12 h-12 object-cover rounded-full mx-auto border-[#2e4a33]"
          src={user.photoURL || 'placeholder-avatar-url.png'} // Add a default/placeholder image URL
          alt={`${user.displayName || 'User'}'s profile`}
        />
      </div>
    </div>

    {/* 3. The Dropdown Menu */}
    <ul
      tabIndex={0}
      className="menu menu-sm dropdown-content z-[1] p-2 shadow bg-base-100 rounded-box w-62"
    >
      <li>
        <span className="font-semibold text-base  text-black">
          {user.displayName || 'User'} 
        </span>
        <span className="font-semibold text-base p-2 text-black">
          {user.email || 'User'}
        </span>
      </li>
      <div className="divider my-0"></div> 

      {/* Logout Button/Item */}
      <li>
        <button
          onClick={handleSignOut}
          className="hover:bg-red-500 hover:text-white text-center flex items-center justify-center text-red-500 text-xl font-semibold" 
        >
          Logout
        </button>
      </li>
    </ul>

   </div>) 

   :

   (<div className="flex space-x-3">
    <Link
      to="/login"
      className="sign btn btn-outline md:px-10 border-green-700 text-green-800 hover:bg-[#2e4a33] hover:text-white cursor-pointer"
    >
      Login
    </Link>
    <NavLink
      to="/register"
      className="sign btn btn-outline md:px-10 border-green-700 text-green-800 hover:bg-[#2e4a33] hover:text-white"
    >
      Sign Up
    </NavLink>
  </div>
)}
         
          
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;
