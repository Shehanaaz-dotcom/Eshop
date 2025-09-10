import React from 'react'
import image16 from "../assets//Images/pic1.jpg"
import image17 from "../assets//Images/pic2.jpg"
import image18 from "../assets//Images/pic3.jpg"

const About = () => {
  return (
  
         <div className ="mx-auto py-12 px-4 md:px-16 lg:px-24">
                    <h2 className ="text-2xl font-bold mb-6 text-center "> About Us</h2>
 

     

       
        <div className='flex justify-around text-black'>
          <p>
   e-SHOP was born out of a passion for innovation and a desire to revolution. e-SHOP's primary goal is to make easy shopping without wasting excess efforts for small things.Saving other type of costs by shopping through website.
            Having great offers through Festive seasons encouraging customers to celebrate the festivals heartfeltly with us and making us a part of it.
         <p className="mt-6"> Since our inception, we've worked tirelessly to curate a diverse selection of categories from Fashion to Beauty to electronics and Home essentials to make the shopping experience more fabulous  </p>

          </p>
        </div>
        <div>
            <h3 className="mt-10 font-bold">Meet our Team</h3>
            <div className="my-10 flex flex-col md:flex-row gap-16 justify-center">
                <div>
                <img className="w-80 md:max-w-[450px]" src={image16}/>
                <h4 className="flex justify-center">Peter Williams</h4>
                <p  className="flex justify-center"> Chief Marketing Officer</p>
                </div> 
                <div>   
               <img  className="w-80 md:max-w-[450px]" src={image17}/>
                  <h4 className="flex justify-center">Lily Middlewest</h4>
                <p  className="flex justify-center"> CEO</p>
                 </div>
                 <div>
                <img  className="w-80 md:max-w-[450px]" src={image18}/>
                   <h4 className="flex justify-center">Brian Litway</h4>
                <p  className="flex justify-center"> Managing Director</p>
                </div>
                </div>



            </div>

 
     </div>
  
  )
}

export default About
