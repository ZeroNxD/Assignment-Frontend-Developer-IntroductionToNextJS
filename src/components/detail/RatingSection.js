"use client";
import { useEffect, useState } from "react";
import { MdFavorite } from "react-icons/md";
import { toast } from "sonner";

const FavoriteSection = ({ productId }) => {
  const [favoriteProducts, setFavoriteProducts] = useState(() => {
    const products = localStorage.getItem("favoriteProducts");
    return products ? JSON.parse(products) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoriteProducts", JSON.stringify(favoriteProducts))
  }, [favoriteProducts]);

  const isFavorite = favoriteProducts.includes(productId);

  const handleFavorite = () => {
    if(isFavorite){
      setFavoriteProducts((prev) => 
        prev.filter((id) => id !== productId)
      );
      toast.error(`Succesfully unfavorited items with id ${productId}` )
    } else {
      setFavoriteProducts((prev) => [...prev, productId]);
      toast.success(`Successfully added new items with id ${productId} into favorite list`)
    }
  }

  return (
    <>
        <button onClick={() => handleFavorite()} className="group flex flex-row gap-4 items-center bg-gray-300 py-2 px-6 rounded-xl cursor-pointer hover:bg-gray-200 hover:shadow-md transition-all duration-300 ease-in-out">
            <MdFavorite 
                size={24} 
                className={`transition-colors duration-300 ease-in-out ${isFavorite ? 'group-hover:text-gray-500 text-red-500' : 'group-hover:text-red-500'}`}
            />
            <p className={`text-lg font-semibold transition-colors duration-300 ease-in-out ${isFavorite ? 'group-hover:text-gray-500' : 'group-hover:text-gray-700'}`}>{isFavorite ? "Favorited" : "Add to Favorite"}</p>
        </button>
    </>
  )
}

export default FavoriteSection