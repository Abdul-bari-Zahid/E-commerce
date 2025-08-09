// import React from 'react'
// import { useSelector } from 'react-redux'
// import ProductCart from '../component/ProductCart'
// const Shop = () => {
//     const products = useSelector(state => state.product)
//   return (
     
//         <div className='mx-auto py-12 px-4 md:px-16 lg:px-24'>
//                <h2 className='text-2xl font-bold mb-6 text-center '>Shop</h2>
//                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer ">
//                  {products.products.map(((product) => (
//                  <ProductCart product={product} />)))}
//                </div></div>
//   )
// }

// export default Shop




import React from 'react'
import { useSelector } from 'react-redux'
import ProductCart from '../component/ProductCart'

const Shop = () => {
    const products = useSelector(state => state.products)
    return (
        <div className='mx-auto py-12 px-4 md:px-16 lg:px-24'>
               <h2 className='text-2xl font-bold mb-6 text-center'>Shop</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer ">
                 {products.products.map((product) => (
                    
               
  <ProductCart product={product} />

                 ))}
               </div>
               </div>
    )
}

export default Shop






// import React from 'react'
// import { useSelector } from 'react-redux'
// import ProductCart from '../component/ProductCart'

// const Shop = () => {
//     const products = useSelector(state => state.products) // 🔥 Corrected line

//     return (
//         <div className='mx-auto py-12 px-4 md:px-16 lg:px-24'>
//             <h2 className='text-2xl font-bold mb-6 text-center '>Shop</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer ">
//                 {products && products.products ? (
//                     products.products.map((product, index) => (
//                         <ProductCart key={index} product={product} />
//                     ))
//                 ) : (
//                     <p className="text-center col-span-full">No products found.</p>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default Shop
