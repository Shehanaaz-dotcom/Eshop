import React from 'react'
import MenCategory from '../assets/Images/Men.jpg'
import WomenCategory from '../assets/Images/Women.jpg'
import KidsCategory from '../assets/Images/Kids.jpg'

const categories =[
    {
        title:'Men',
        imageUrl : MenCategory,
    },

     {
        title:'Women',
        imageUrl :WomenCategory,
    },
     {
        title:'Kids',
        imageUrl :KidsCategory,
    },
];
const CategorySection = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 cursor-pointer">
        {categories.map((category,index)=>(
            <div className="relative h-64 tranform transition-transform duration-300 hover:scale-105 cursor-pointer" key = {index}>
                <img src={category.imageUrl} alt="" className="w-full h-full object-cover rounded-lg shadow-md"/>
                <div className="absolute top-20 left-12">
                       <p className="text-xl font-bold">{category.title} </p>
                       
                   <p className="text-gray-600">View All </p>

                    </div>
                </div>

        ))}
      
    </div>
  )
}

export default CategorySection

