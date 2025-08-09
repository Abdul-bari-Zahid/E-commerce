import React from 'react'
import { Categories } from '../assets/mockData'
import InfoSection from '../component/InfoSection'
import CategorySection from '../component/CategorySection'
import { setProducts } from '../redux/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { mokedata } from '../assets/mockData'
import ProductCart from '../component/ProductCart'
import Shop from './Shop'
import Hero from '../assets/Images/hero.png'
const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products)

  useEffect(() => {
    dispatch(setProducts(mokedata))
  }, [dispatch])

  
  return (
    <div>
    <div className="bg-white mt-2 px-4 md:px-16 lg:px-24">
      <div className='container mx-auto py-4 flex flex-col md:flex-row space-x-2 '>
        <div className='w-full md:w-3/12'>
          <div className='bg-red-600 text-white text-xs font-bold px-2 py-2.5'> SHOP By Catagories</div>
          <ul className='space-y-4 bg-gray-100 p-3 border border-gray-200'>
            {Categories.map((category, index) => (
              <li key={index} className='flex items-center text-sm font-medium text-gray-700 hover:text-red-500 cursor-pointer'>
                <div className='w-2 h-2 mr-2 border border-red-500 rounded-full'></div>
                {category}
              </li>
            ))}
          </ul>
        </div>
        <div className='w-full md:w-9/12 mt-8 md:mt-0 h-96 relative'>
          <img src={Hero} className='h-full w-full' alt="" />
          <div className='font-bold text-red-600 absolute top-1/3 left-1/2 -translate-x-1/2'>
         
          </div>
        </div>
      </div>

      <InfoSection />
      <CategorySection />
      <div className='container mx-auto py-12'>
        <h2 className='text-2xl font-bold mb-6 text-center '>Top Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer ">
          {products.products.slice(0, 5).map((product) => (
            <div key={product.id}>
              <ProductCart product={product} />
            </div>
          ))}
        </div>
        
      </div>

    </div>
<Shop />
    </div>
  )
}

export default Home
       
