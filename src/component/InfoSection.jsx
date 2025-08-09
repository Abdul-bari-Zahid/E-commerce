import React from 'react'
import { FaShippingFast, FaHeadset, FaMoneyBillWave, FaLock, FaTag } from 'react-icons/fa';

const InfoSection = () => {
    const infoItems = [
        {
            icon: <FaShippingFast className='text-3xl text-red-600'/>,
            title: "Free Shipping",
            description: "Get Your Order Delivered for Free",
            
        },
        {
            icon: <FaHeadset className='text-3xl text-red-600 ml-20'/>,
            title: "24/7 Support",
            description: "We're here to help",
            },
        {
            icon: <FaMoneyBillWave className='text-3xl text-red-600 ml-20'/>,
            title: "100% Money Back Guarantee",
            description: "Full Refund if You Don't Like the Product",
        },
        {
            icon: <FaLock className='text-3xl text-red-600 ml-20'/>,
            title: "Secure Payment",
            description: "Your Payment Information is Safe with Us",
        },
      
    ];
    return (
        <div className='bg-gray-50 py-8'>
            <div className='container mx-auto px-4 md:px-16 lg:px-24 '>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {infoItems.map((item, index) => (
                        <div key={index} className='bg-white p-6 rounded-lg shadow-md text-center transform transition-transform duration-300 hover:scale-105'>
                            <div className='mb-4'>
                                {item.icon}
                            </div>
                            <h3 className='text-lg font-semibold mb-2'>{item.title}</h3>
                            <p className='text-gray-600'>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}




export default InfoSection




// import React from 'react'
// import { FaShippingFast, FaHeadset, FaMoneyBillWave, FaLock } from 'react-icons/fa';

// const InfoSection = () => {
//     const infoItems = [
//         {
//             icon: <FaShippingFast className='text-3xl text-red-600'/>,
//             title: "Free Shipping",
//             description: "Get Your Order Delivered for Free",
            
//         },
//         {
//             icon: <FaHeadset className='text-3xl text-red-600'/>,
//             title: "24/7 Support",
//             description: "We're here to help",
//             },
//         {
//             icon: <FaMoneyBillWave className='text-3xl text-red-600'/>,
//             title: "100% Money Back Guarantee",
//             description: "Full Refund if You Don't Like the Product",
//         },
//         {
//             icon: <FaLock className='text-3xl text-red-600'/>,
//             title: "Secure Payment",
//             description: "Your Payment Information is Safe with Us",
//         }
//     ];
//     return (
//        <div>
        
//         </div>
//     );
// }




// export default InfoSection
