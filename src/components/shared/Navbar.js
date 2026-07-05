'use client';
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Navbar = () => {
  const pathName = usePathname();
  return (
    <div className='fixed top-0 left-0 z-50 flex flex-row gap-10 w-full p-4 items-center justify-center font-bold text-xl bg-white'>
        <Link 
            href={"/"} 
            className={`hover:underline hover:underline-offset-4 transition-all duration-300 ease-in-out
            ${pathName === "/" ? "text-blue-700 underline underline-offset-4" : ""}`}>
              Home
        </Link>
        <Link 
            href={"/contact"} 
            className={`hover:underline hover:underline-offset-4 transition-all duration-300 ease-in-out
            ${pathName === "/contact" ? "text-blue-700 underline underline-offset-4" : ""}`}>
              Contact
        </Link>
    </div>
  )
}

export default Navbar