// import React from 'react'
// import { useSelector } from 'react-redux'
// import ProductCart from '../component/ProductCart'
// import EmptyCart from '../assets/Images/emptycart.jpg'

// const FilterData = () => {
//     const filterProducts = useSelector(state => state.product.filteredData)
//   return (
//    <div className='mx-auto py-12 px-4 md:px-16 lg:px-24'>
//     {filterProducts.lenght > 0 ?
//     <>
//                <h2 className='text-2xl font-bold mb-6 text-center'>Shop</h2>
//                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer ">
//                  {filterProducts.map(((product) => (
//                      <ProductCart product={product} />
//                   )))}
//                 </div>
//                 </>
// :
// <div className='flex justify-center'>
//   <img src={EmptyCart} alt="Empty Cart" className='h-96 mt-4' />
// </div>
// }
//                </div>
//   )
// }

// export default FilterData
import React from 'react';
import { useSelector } from 'react-redux';
import ProductCart from '../component/ProductCart';
import EmptyCart from '../assets/Images/emptycart.jpg';

const FilterData = () => {
    // FIX 1: Use state.products (plural) to match your slice name
    const filterProducts = useSelector(state => state.products.filteredData);

    return (
        <div className='mx-auto py-12 px-4 md:px-16 lg:px-24'>
            {/* FIX 2: Correct typo from 'lenght' to 'length' and add a check for filterProducts */}
            {filterProducts && filterProducts.length > 0 ? (
                <>
                    <h2 className='text-2xl font-bold mb-6 text-center'>Search Results</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {filterProducts.map((product) => (
                            // Add a unique 'key' prop for performance and to avoid warnings
                            <ProductCart key={product.id} product={product} /> 
                        ))}
                    </div>
                </>
            ) : (
                <div className='flex flex-col items-center justify-center'>
                    <h2 className='text-2xl font-bold mb-4 text-gray-600'>No Products Found</h2>
                    <img src={EmptyCart} alt="Empty Cart" className='h-96 mt-4' />
                </div>
            )}
        </div>
    );
};

export default FilterData;