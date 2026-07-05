"use client";
import Image from "next/image"
import { IoStar } from "react-icons/io5";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
           try {
                const response = await fetch("https://fakestoreapi.com/products");
                const data = await response.json();
                setProducts(data);
           } finally {
                setLoading(false);
           }
        }

        fetchProducts();
    }, [])

    const filteredProducts = products.filter((product) => 
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    const viewDetail = (productId) => {
        router.push(`/products/${productId}`)
    }
    
    if(loading){
        return (
            <div className="text-center py-20 font-bold text-xl">
                Loading Products....
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center">
                <input 
                    type="text" 
                    placeholder="Search products" 
                    value={search} onChange={(e) => setSearch(e.target.value)}
                    className="w-[50%] border border-gray-500 py-2 px-4 rounded-lg font-semibold"    
                />
            </div>

            {filteredProducts.length === 0 ? (
                <h1 className="text-xl font-semibold">
                    No products found.
                </h1>
            ) : (
                <div className="grid grid-cols-3 gap-10 text-center">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="flex flex-col gap-5 h-full bg-white rounded-lg p-6 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out">
                            <div className="relative h-60 p-10 bg-gray-100 rounded-lg">
                                <Image 
                                    src={product.image} 
                                    alt={product.title} 
                                    fill 
                                    className=" object-contain" 
                                    loading="lazy"
                                />
                            </div>

                            <div className="flex flex-col flex-1 gap-10">
                            <h1 className="text-base font-semibold">{product.title}</h1>
                            <div className="flex flex-row justify-between items-center mt-auto">
                                
                                <div className="flex flex-row gap-4">
                                    <div className="flex flex-row gap-2 px-3 py-2 rounded-lg border border-gray-300 bg-gray-100 items-center hover:bg-gray-200 transition-colors duration-300 ease-in-out">
                                        <IoStar className="text-yellow-400"/>
                                        <p className="font-bold">{product.rating.rate}</p>
                                    </div>
                                </div>
                                <button onClick={() => viewDetail(product.id)} className="px-4 py-2 bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors duration-300 ease-in-out">
                                    <p className="text-sm text-white font-semibold">View Details</p>
                                </button>
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ProductList