import React from 'react'
import assets from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='md:mx-10'>

        {/* Main Footer Grid */}
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

          {/* Left-section */}
          <div className='-my-0.5 text-center sm:text-left'>
            <img 
              className="mx-auto sm:mx-0 mb-5 w-40" 
              src={assets.logo2} 
              alt="HealthBridge Logo" 
            />
            <p className='-my-0.5 w-full md:w-2/3 text-gray-900 leading-6 mx-auto sm:mx-0'>
              HealthBridge makes healthcare simple and accessible. Browse through
              experienced doctors, check availability, and schedule appointments
              with ease—all in one place.
            </p>
          </div>

          {/* Center-section */}
          <div className='text-center sm:text-left'>
            <p className='text-xl font-medium mb-3'>Company</p>
            <ul className='flex flex-col gap-3 text-gray-900'>
              <li>Home</li>
              <li>About</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Right-section */}
          <div className='text-center sm:text-left'>
            <p className='text-xl font-medium mb-3'>Get In Touch</p>
            <ul className='flex flex-col gap-3 text-gray-900'>
              <li>Email: pt022802@gmail.com</li>
              <li>Phone: +91-6261680834</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright full width */}
      <div>
        <p className="bg-blue-600 py-3 text-sm text-center text-white w-screen -mx-[calc((100vw-100%)/2)]">
          © 2025 HealthBridge. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer
