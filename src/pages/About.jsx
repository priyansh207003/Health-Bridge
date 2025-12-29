import React from 'react'
import assets from '../assets/assets'
const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT<span className='text-gray-900 font-medium'> US</span></p>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-12'>
          <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-700'>
          <p>Welcome to HealthBridge , Your trusted partner in managing your healthcare needs conveniently and efficiently, We understand challenges Face when it comes
            to scheduling Doctors Appointment and managing their Health Records </p>
          <p>HealthBridge is commited to excellence in healthcare technology. We continuesly strive to enhance our platform integrating the latest advancements to provide you with the best possible experience.</p>
          <b className='text-gray-950'>Our Vision </b>
          <p>To create a seamless and patient-centric healthcare experience that empowers individuals to take control of their health.</p>
        </div>
      </div>
      <div className='text-xl my-4'> <p className='text-gray-500'>Why Choose <span className='text-gray-950 font-medium'>HealthBridge?</span></p></div>
      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[-15px] hover:bg-green-500 hover:text-white active:bg-green-500 active:text-white focus:bg-green-500 focus:text-white transition-all duration-300 text-gray-600 cursor-pointer'><b>Efficiency</b>
        <p>Streamlined Appointment scheduling that fits into your busy lifestyle.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[-15px] hover:bg-green-500 hover:text-white active:bg-green-500 active:text-white focus:bg-green-500 focus:text-white transition-all duration-300 text-gray-600 cursor-pointer'><b>Accessibility</b>
        <p>Access your health records and manage appointments from anywhere, anytime.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[-15px] hover:bg-green-500 hover:text-white active:bg-green-500 active:text-white focus:bg-green-500 focus:text-white transition-all duration-300 text-gray-600 cursor-pointer'><b>Support</b>
        <p>Our dedicated support team is here to assist you with any inquiries.</p>
        </div>
      </div>

    </div>
  )
}

export default About
