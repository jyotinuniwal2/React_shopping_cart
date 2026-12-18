import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { initialProducts } from '../data/product'
import { ChevronLeft, Tag, Zap, ShoppingCart } from 'lucide-react';

const ProductDetail = () => {

  const { id } = useParams();
  const [product, setproduct] = useState();

  useEffect(() => {
    setproduct(initialProducts.find((data) => data.id == id));
  }, [id])

  return <>  
    <div
     className='container mx-auto px-4 md:px-8 bg-gray-900 min-h-screen rounded-2xl       shadow-2xl my-8 p-6 md:p-12 border border-gray-800'>
      <Link to={'/'}>
        <button className='cursor-pointer flex items-center text-gray-300 hover:text-yellow-400 transition duration-150 mb-12 font-semibold text-lg'>
          <ChevronLeft className="w-6 h-6 mr-1" />

          <span>Back to All Products </span>
        </button>
      </Link>


      <div className='grid grid-cols-1 lg:grid-cols-2 gap-1'>

        <div className='w-full'>
          <img src={product?.image} alt={product?.name} className='w-[400px] h-[400px] object-cover rounded-2xl  shadow-2xl shadow-gray-950/50 border-4 border-gray-800' />
        </div>

   

      <div className='flex flex-col justify-between'>

        <div>
          <h1 className='text-4xl font-extrabold text-white mb-4 leading-tight tracking-tighter'>{product?.name}</h1>
        </div>

        <p className='text-3xl font-extrabold text-yellow-400 mb-4'>₹{product?.price.toFixed(2)}
        </p>

        <h2 className='text-xl font-bold text-gray-200 mb-2 border-b border-e-yellow-900/50 pb-2 flex items-center space-x-2 '>
          <Tag className='w-5 h-5 text-yellow' />
          <span>Product Overview</span>
        </h2>

        <p className='text-gray-500 text-lg leading-relaxed mb-3'>{product?.description}</p>

        <ul className='space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border-gray-700'>

          <li className='flex items-center space-x-3 text-lg'>
            <Zap className='w-5 h-5 text-yellow-500'></Zap>
            <span>High-Quality, Professional Grade Materials</span>
          </li>
          <li className='flex items-center space-x-3 text-lg'>
            <Zap className='w-5 h-5 text-yellow-500'></Zap>
            <span>Comprehensive 1-Year Manufacturer Warranty</span>
          </li>
          <li className='flex items-center space-x-3 text-lg'>
            <Zap className='w-5 h-5 text-yellow-500'></Zap>
            <span>Immediate shipping for In-Stock Items</span>
          </li>
        </ul>
    

      <div className='mt-5 space-y-4 flex justify-center items-center flex-col '>
       
        <button 
          onClick={()=>addToCart(product)}
          className=' w-full py-3 bg-yellow-600 text-white font-bold rounded-full shadow-lg shadow-yellow-800/50 cursor-pointer hover:bg-yellow-700 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-rose-500/20 uppercase tracking-wider'>

          <ShoppingCart className="w-6  h-6"/>
         <span>Add to Cart</span>

        </button>
           
           <Link to ={'/'} className='w-full py-3 border-2 border-yellow-600 text-yellow-600 text-yellow font-bold rounded-full  shadow-yellow-800/50 cursor-pointer hover:bg-yellow-900/50 transition duration-300  flex items-center justify-center  space-x-2 transform hover:ring-4 hover:ring-blue-200/40 uppercase tracking-wider'>
           Keep Shopping
           </Link>


        </div>
      </div>
    </div>
  </div>
  </>

}


export default ProductDetail