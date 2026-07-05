"use client";
import { useRouter } from 'next/navigation'
import { IoArrowBackCircleSharp } from "react-icons/io5";

const BackSection = () => {
    const router = useRouter();

    const backToHome = () => {
        router.push("/");
    }

    return (
        <div className='self-start'>
            <button onClick={() => backToHome()} className='flex flex-row gap-4 items-center bg-purple-500 py-2 px-4 rounded-xl border-2 border-black cursor-pointer hover:text-white hover:bg-purple-700 transition-colors duration-300 ease-in-out'>
                <IoArrowBackCircleSharp size={36}/>
                <p className='font-bold text-lg'>Back to Home</p>
            </button>
        </div>
    )
}

export default BackSection