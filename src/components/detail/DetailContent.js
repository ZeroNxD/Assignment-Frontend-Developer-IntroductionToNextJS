"use client";
import Image from 'next/image'
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react'
import { BiSolidCategory } from "react-icons/bi";
import { IoStar } from "react-icons/io5";
import { IoMdPricetags } from "react-icons/io";
import { FaDollarSign } from "react-icons/fa6";
import FavoriteSection from './RatingSection';

const DetailContent = () => {
    const { slug }  = useParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            const response = await fetch(`https://fakestoreapi.com/products/${slug}`);
            const data = await response.json();
            setProduct(data);
        };

        fetchProduct();
    }, [slug])

    if (!product) {
        return (
            <div className="flex justify-center items-center h-96">
            Loading...
            </div>
        );
    }

    return (
        <div className='flex flex-col gap-4 px-20 py-10 w-full items-center justify-center'>
            <Image 
                    src={product?.image}
                    alt={product?.title}
                    width={320}
                    height={160}
                    className='bg-gray-100 p-8 rounded-lg'
            />
            <div className='flex flex-col gap-6 p-8 items-center justify-center text-center'>
                <h1 className='text-2xl font-bold'>{product?.title}</h1>
                <div className='flex flex-row gap-4 items-center'>
                    <div className="flex flex-row gap-3 px-3 py-2 rounded-lg border border-gray-300 bg-blue-400 items-center font-semibold hover:bg-blue-500 hover:text-white transition-colors duration-300 ease-in-out">
                        <BiSolidCategory size={22}/>
                        <p className="text-base">{product?.category}</p>
                    </div>
                    <div className="flex flex-row gap-2 px-3 py-2 rounded-lg border border-gray-300 bg-gray-100 items-center hover:bg-gray-200 transition-colors duration-300 ease-in-out">
                        <IoStar className="text-yellow-400"/>
                        <p className="font-bold">{product?.rating.rate} of {product?.rating.count} orders</p>
                    </div>
                </div>
                <p className='text-lg font-semibold'>{product?.description}</p>

                <div className='flex flex-col gap-2'>
                    <h1 className='text-2xl font-bold'>Price Only</h1>
                    <div className='flex flex-row gap-8 items-center'>
                        <IoMdPricetags size={33}/>
                        <div className="flex flex-row gap-3 px-6 py-2 rounded-lg text-center border border-gray-300 bg-green-400 items-center justify-center font-semibold hover:bg-green-500 hover:text-white transition-colors duration-300 ease-in-out">
                            <FaDollarSign size={22}/>
                            <p className="text-lg">{product?.price}</p>
                        </div>
                        <IoMdPricetags className='scale-x-[-1]' size={33}/>
                    </div>
                </div>
            </div>

            <FavoriteSection productId={product?.id}/>
        </div>
    )
}

export default DetailContent