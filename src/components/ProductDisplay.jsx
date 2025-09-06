import React, { useContext, useState } from 'react'
import { StoreContext} from '../context/StoreContext'
import FoodItems from './FoodItems';

const ProductDisplay = () => {

    const {products} = useContext(StoreContext);
      const [filter, setFilter] = useState("all");

       const filteredProducts =
    filter === "all"
      ? products
      : products.filter((item) => item.category === filter);

  return (
    <div className='bg-gray-50 p-4 mt-10' id='products'>

        <h1 className='text-4xl font-bold text-center mb-6 text-gray-800'>Top collection</h1>

        
      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setFilter("all")}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          All
        </button>
        <button
          onClick={() => setFilter("men's clothing")}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Men
        </button>
        <button
          onClick={() => setFilter("women's clothing")}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Women
        </button>
      </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            {filteredProducts.map((item,index)=>{
                return<FoodItems key={index}
                 id={item.id} image={item.image} title={item.title} price={item.price} 
                />
            })}
        </div>

    </div>
  )
}

export default ProductDisplay