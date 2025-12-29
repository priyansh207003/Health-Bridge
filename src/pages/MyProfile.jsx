import React, { useState } from 'react'
import assets from '../assets/assets'

const MyProfile = () => {
  const [userdata,setUserdata] = useState({
    name:"Priyansh Tiwari ",
    image:assets.profile_pic,
    email:'ec22_priyanshtiwari@ggct.co.in',
    Phone:'+91-987456321',
    Address:{
      line1:'Abhi electronics',
      line2:'Shahpura Bhitoni, Jabalpur'
    },
    Gender:'Male',
    DOB:'20-7-2003'
  })
   const [isEdit, setIsEdit] = useState(false)
  return (
    <div className='max-w-lg flex flex-col gap-2 text-sm'>
      <img className='w-40 rounded-4xl' src={userdata.image} alt="" />
      {
        isEdit
        ? <input className='bg-gray-100 text-3xl font-medium max-w-60 mt-4' type="text" onChange={(e)=> setUserdata(prev=>({...prev,name:e.target.value}))} value={userdata.name} />
        : <p className='font-medium text-3xl text-neutral-800 mt-4'>{userdata.name}</p>
      }
      <hr className='bg-zinc-400 h-[1px] border-none '/> 
      <div>
        <p className='text-neutral-500 underline mt-3'>Contact Information </p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-800'>
          <p className='font-medium'>Email id:</p>
          {
        isEdit
        ? <input type="text" onChange={(e)=> setUserdata(prev=>({...prev,email:e.target.value}))} value={userdata.email} />
        : <p className='text-blue-500'>{userdata.email}</p>

          }
          <p className='font-medium'>Phone: </p>
          {
        isEdit
        ? <input className='bg-gray-300 max-w-52' type="text" onChange={(e)=> setUserdata(prev=>({...prev,Phone:e.target.value}))} value={userdata.Phone} />
        : <p className='text-blue-500'>{userdata.Phone}</p>
          }
          <p className='font-medium'>Address:</p>
          {
            isEdit
            ? <p>
              <input className='bg-gray-200' onChange={(e)=>setUserdata(prev=>({...prev.Address,line1:e.target.value}))} type="text" value={userdata.Address.line1} />
              <br />
              <input className='bg-gray-200' onChange={(e)=>setUserdata(prev=>({...prev.Address,line2:e.target.value}))} type="text" value={userdata.Address.line2}  />
            </p>
            :<p className='text-gray-500'>
              {userdata.Address.line1}
              <br />
              {userdata.Address.line2}
            </p>
          }
        </div>
      </div>
      <div>
        <p className='text-neutral-500 underline mt-3'>Basic Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3'>
          <p className='font-medium'>Gender :</p>
          {
        isEdit
        ? <select className='max-w-20 bg-gray-200' onChange={(e)=> setUserdata(prev =>({...prev,Gender:e.target.value}))} value={userdata.Gender}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        : <p className='text-gray-600'>{userdata.Gender}</p>
          }
          <p className='font-medium'>D.O.B</p>
          {
            isEdit
            ? <input className='max-w-28 bg-gray-200' onChange={(e)=> setUserdata(prev =>({...prev,DOB:e.target.value}))} value={userdata.DOB}  type="date" />
            : <p className='text-gray-600'>{userdata.DOB}</p>
          }
        </div>
      </div>
      <div>
        {
          isEdit
          ? <button className='border border-green-500  px-8 py-2 rounded-full hover:scale-105 transition-all duration-300 hover:bg-green-500 hover:text-white' onClick={()=>{setIsEdit(false)}}>Save Information</button>
          :<button className='border border-green-500 px-8 py-2   rounded-full hover:scale-105 transition-all duration-300 hover:bg-green-500 hover:text-white' onClick={()=>{setIsEdit(true)}}>Edit</button>
        }
      </div>

      
    </div>
  )
}

export default MyProfile
