"use client";
import React from 'react'
import { IoIosContact } from "react-icons/io";
import { CgMail } from "react-icons/cg";
import { FaWhatsapp, FaGithub } from "react-icons/fa";

const page = () => {

  const handleClick = (action) => {
    switch(action) {
      case "email":
        window.location.href = "mailto:petersenkevin123@gmail.com";
        break;
      case "whatsapp":
        window.open("https://wa.me/6281211137770", "_blank");
        break;
      case "github":
        window.open("https://github.com/ZeroNxD", "_blank");
        break;
      default:
        break;
    }
  };

  return (
    <div className='flex flex-col gap-8 p-25 items-center justify-center'>
        <IoIosContact size={240}/>
        <h1 className='font-bold text-xl'>Feel free to contact me...</h1>
        <div className='flex flex-row gap-4'>
            <button onClick={() => handleClick("email")} className='flex flex-row gap-2 items-center bg-red-300 py-3 px-4 rounded-lg cursor-pointer hover:bg-red-400 transition-colors duration-300 ease-in-out'>
                <CgMail size={28}/>
                <p className='font-semibold'>: petersenkevin123@gmail.com</p>
            </button>
            <button onClick={() => handleClick("whatsapp")} className='flex flex-row gap-2 items-center bg-green-300 py-3 px-4 rounded-lg cursor-pointer hover:bg-green-400 transition-colors duration-300 ease-in-out'>
                <FaWhatsapp size={28}/>
                <p className='font-semibold'>: +62 81211137770</p>
            </button>
            <button onClick={() => handleClick("github")} className='flex flex-row gap-2 items-center bg-blue-300 py-3 px-4 rounded-lg cursor-pointer hover:bg-blue-400 transition-colors duration-300 ease-in-out'>
                <FaGithub size={28}/>
                <p className='font-semibold'>: ZeroNxD</p>
            </button>
        </div>
    </div>
  )
}

export default page