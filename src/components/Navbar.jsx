import { SignedIn, SignedOut , SignInButton, UserButton } from '@clerk/clerk-react'
import { MapPin, ShoppingCart } from 'lucide-react'
import React, { useState } from 'react'
import { CgClose } from 'react-icons/cg'
import { FaCaretDown } from 'react-icons/fa'
import { Link, NavLink } from 'react-router-dom'

const Navbar = ({location , getLocation , openDropdown , setOpenDropdown}) => {
  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown)
  }
  return (
    <div className='py-3 shadow-lg'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        {/* Logo */}
        <div className='flex items-center gap-7'>
          <Link to={"/"}>
          <h1 className='text-3xl font-semibold'><span className='text-red-500'>Z</span>aptro</h1>
          </Link>
          <div className='text-gray-700 flex items-center gap-2 cursor-pointer'>
            <MapPin className='text-red-500 ' />
            <span className='font-semibold'>{location ? <div className='-space-y-2'>
              <p>{location.country}</p>
              <p>{location.state}</p>
            </div> : "Add Location"}</span>
            <FaCaretDown onClick={toggleDropdown} />
          </div>
          {
            openDropdown ? <div className='w-[250px] h-max shadow-xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md'>
              <h1 className='font-semibold mb-4 text-lg flex justify-between'>Change Location <span onClick={toggleDropdown}><CgClose size={25} /></span></h1>
              <button onClick={getLocation} className='bg-red-500 px-5 py-2 m-auto rounded-md text-center cursor-pointer text-md text-white hover:bg-red-600 duration-300'>Detect my location</button>
            </div> : null
          }
        </div>

          {/* menu */}

        <div className='flex items-center'>
        <ul className='flex gap-7 items-center text-lg font-bold'>
          <NavLink to={'/'} className={({isActive}) => `${isActive ? "border-b-3 transition-all border-red-500": "text-black"} cursor-pointer`}><li>Home</li></NavLink>
          <NavLink to={'/products'} className={({isActive}) => `${isActive ? "border-b-3 transition-all border-red-500": "text-black"} cursor-pointer`}><li>Products</li></NavLink>
          <NavLink to={'/contact'} className={({isActive}) => `${isActive ? "border-b-3 transition-all border-red-500": "text-black"} cursor-pointer`}><li>Contacts</li></NavLink>
          <NavLink to={'/about'} className={({isActive}) => `${isActive ? "border-b-3 transition-all border-red-500": "text-black"} cursor-pointer`}><li>Abouts</li></NavLink>
        </ul>
        <Link to={"/cart"} className='ml-4 mr-5 relative'>
          <ShoppingCart size={25} className='text-black ' />
          <span className='absolute -top-2.5 text-xs left-4 px-1 text-white bg-red-500 rounded-full'>0</span>
        </Link>
    <div>
      <SignedOut>
        <SignInButton className="bg-red-500 text-white px-5 py-2 cursor-pointer rounded-2xl " />
      </SignedOut>
      <SignedIn>
      <UserButton />
      </SignedIn>
    </div>
      </div>
      </div>
    </div>
  )
}

export default Navbar