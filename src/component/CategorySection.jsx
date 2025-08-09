import React from 'react'
import WoMen from '../assets/Images/women.jpg'
import Men from '../assets/Images/men.jpg'
import Kid from '../assets/Images/kid.jpg'


   const categories = [
{
    title: "MEN ",
    imageURL  : Men,
},{
     title: "KIDS ",
    imageURL  : Kid,
   },{
     title: "WOMEN ",
    imageURL  : WoMen,
}
   ]
const CategorySection = () => {

  return (
<div className='container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 cursor-pointer mt-8'>
{categories.map((category, index)=>(
    <div key={index} className='relative h-64 transform transition-transform duration-300 hover:scale-105 cursor-pointer'>
            <img src={category.imageURL} alt={category.title} className='w-full h-full object-cover rounded-lg shadow-md' />
          <div className='absolute top-45 left-7'>
            <p className='text-xl font-bold'>{category.title}</p>
            <p className='text-gray-600'>View All</p>
          </div>
        
    </div>
))}
    </div>
  )
}

export default CategorySection
