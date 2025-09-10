import React from 'react'
import image19 from "../assets//Images/pic4.jpg"

const Contact = () => {
  return (
    <div className ="mx-auto py-12 px-4 md:px-16 lg:px-24">
                    <h2 className ="text-2xl font-bold mb-6 text-center ">Contact Us</h2>
                    <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
                        <img className="w-full md:max-w-[480px]" src={image19}/>
                        <div className="flex flex-col justify-center items-start gap-6">
                            <p className="font-semibold text-xl text-gray-600">Any Queries</p>
                            <p className="text-gray-500">Support : +32 4555 7889</p>
                            <p className="text-gray-500">Mail : www.eshop.com</p>

                        </div>


                    </div>
      
    </div>
  )
}

export default Contact
