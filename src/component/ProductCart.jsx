import React from 'react'
import { FaStar } from 'react-icons/fa'
import { addToCart } from '../redux/cartSlice'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
const ProductCart = ({ product }) => {

  
  const dispatch = useDispatch();
  const handleAddToCart = (e, product) => {
    e.stopPropagation()
    e.preventDefault()
    dispatch(addToCart(product))
    alert(`${product.title} has been added to the cart!`)
  }
  return (
    <Link to={`/product/${product.id}`}>
    <div className="bg-white p-4 rounded shadow relative border-gray-900 transform transition-transform duration-300 hover:scale-105 shadow-lg transition-transform duration-300">

      <img src={product.image} alt={product.title} className='w-full h-48 object-contain mb-4' />
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p className=" text-gray-500">${product.price}</p>
      <div className="flex items-center space-x-1  mt-2">
        <FaStar className='text-yellow-500'/> 
        <FaStar className='text-yellow-500'/>
         <FaStar className='text-yellow-500'/>
          <FaStar className='text-yellow-500'/>
      </div>
      <div className='absolute bottom-4 right-2 flex items-center justify-center w-10 h-10 bg-red-600 group text-white text-sm rounded-full hover:w-32 hover:bg-red-700 transition-all'
      onClick={(e) => handleAddToCart(e, product)}>
        <span className="group-hover:hidden ">+</span>
        <span className="hidden group-hover:block">Add to Cart</span>

      </div>

    </div>
    </Link>
  )
}

export default ProductCart
