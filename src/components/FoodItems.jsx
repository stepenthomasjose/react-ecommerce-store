import React, { useContext} from 'react'
import { IoAddCircle } from "react-icons/io5";
import { FaMinusCircle } from "react-icons/fa";
import { StoreContext } from '../context/StoreContext';

const FoodItems = ({id,image,title,category,price}) => {

  const {cartItems,addToCart,removeFromCart} = useContext(StoreContext)

  return (
   <div className="bg-white shadow-md rounded-lg p-4 relative">
      <img src={image} alt={title} className="w-full h-40 object-contain mb-4" />
      {
        !cartItems[id]  ? (
          <IoAddCircle onClick={()=>addToCart(id)} className='absolute bottom-3 right-3 text-green-600 text-4xl cursor-pointer hover:scale-110 transition'/>
        ):(
          <div className='absolute bottom-3 right-3 flex items-center gap-3 bg-white px-3 py-1 rounded-full shadow-md'>
             <FaMinusCircle onClick={()=>removeFromCart(id)} className='text-red-600 text-3xl cursor-pointer hover:scale-110 transition'/>
               <p className="font-semibold text-lg">{cartItems[id]}</p>

               <IoAddCircle onClick={()=>addToCart(id)} className='text-green-600 text-3xl cursor-pointer hover:scale-110 transition'/>

          </div>
        )
      }
      <h1 className="font-semibold text-lg line-clamp-2">{title}</h1>
      <p className="text-gray-500 text-sm">{category}</p>
      <p className="text-green-600 font-bold mt-2">${price}</p>
    </div>
  )
}

export default FoodItems