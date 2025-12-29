import React, { useState } from 'react'
import assets from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate(); 
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [token, setToken] = useState(true);

  return (
    <div className='flex items-center justify-between text-sm py-1 mb-5 border-b border-b-gray-400'>

      {/* Logo */}
      <img 
        onClick={() => navigate('/')} 
        className='w-25 cursor-pointer' 
        src={assets.logo2} 
        alt="Logo" 
      />

      {/* Navigation Links (Desktop only) */}
      <ul className='px-5 font-medium gap-4 hidden md:flex'>
        <li>
          <NavLink to='/' className='flex flex-col items-center'>
            <span className='py-1'>Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink to='/doctors' className='flex flex-col items-center'>
            <span className='py-1'>All Doctors</span>
          </NavLink>
        </li>
        <li>
          <NavLink to='/about' className='flex flex-col items-center'>
            <span className='py-1'>About</span>
          </NavLink>
        </li>
        <li>
          <NavLink to='/contact' className='flex flex-col items-center'>
            <span className='py-1'>Contact</span>
          </NavLink>
        </li>
      </ul>

      {/* Right Section */}
      <div className='flex items-center gap-4 text-bold'>

        {/* If logged in */}
        {token ? (
          <div 
            className="flex items-center gap-2 cursor-pointer relative"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <img className="w-8 rounded-full" src={assets.profile_pic} alt="Profile" />
            <img className="w-2.5" src={assets.dropdown_icon} alt="Dropdown" />

            {/* Dropdown (Desktop + Mobile) */}
            {showProfileMenu && (
              <div className="absolute top-full right-0 text-base font-medium text-gray-600 z-20 bg-white shadow-md rounded-lg p-2">
                <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                  <p onClick={() => {navigate('/my-profile'); setShowProfileMenu(false)}} className="hover:text-black px-4 cursor-pointer">My Profile</p>
                  <p onClick={() => {navigate('/my-appointments'); setShowProfileMenu(false)}} className="hover:text-black px-4 cursor-pointer">My Appointment</p>
                  <p onClick={() => {setToken(false); setShowProfileMenu(false)}} className="hover:text-black px-4 cursor-pointer">Logout</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={() => navigate('/login')} 
            className='bg-green-500 text-white px-8 py-3 rounded-full cursor-pointer font-light hidden md:block'
          >
            Create account
          </button>
        )}

        {/* Mobile Menu Icon */}
        <img 
          onClick={() => setShowMenu(true)} 
          className='w-6 md:hidden cursor-pointer' 
          src={assets.menu_icon} 
          alt="Menu" 
        />

        {/* Mobile Sidebar Menu */}
        <div className={`${showMenu ? 'fixed w-full h-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <img className='w-36' src={assets.logo2} alt="Logo" />
            <img 
              className='w-7 cursor-pointer' 
              onClick={() => setShowMenu(false)} 
              src={assets.cross_icon} 
              alt="Close" 
            />
          </div>

          {/* Mobile Nav Links */}
          <ul className='flex flex-col gap-6 px-6 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'>Home</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors'>All Doctors</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about'>About</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact'>Contact</NavLink>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default Navbar
