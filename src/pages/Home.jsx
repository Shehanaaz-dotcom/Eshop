import React, {useEffect} from 'react'
import { Categories, mockData } from '../assets/mockData'
import HeroImage from '../assets/Images/heroimage.png'
import InfoSection from '../components/infoSection'
import CategorySection from '../components/CategorySection'
import { setProducts } from '../redux/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import Shop from './Shop'
import About from './About'
import Footer from '../components/Footer'
import Contact from './Contact'
import { useNavigate } from 'react-router-dom'


const Home = () => {
  const dispatch =useDispatch()
  const products =useSelector(state => state.product)
  useEffect(()=>{
    dispatch(setProducts(mockData))
  },[]);
 const navigate =useNavigate();
  const handleClick=()=>{

    navigate('/Shop');

  }
  return (
    <div>
    <div className="bg-white mt-2 px-4 md:px-16 lg:px-24">
    <div className='contianer mx-auto py-4 flex flex-col md:flex-row space-x-2'>
    <div className="w-full md:w-3/12">
                
                    <div className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">CATEGORIES</div>
                     <ul className="space-y-4 bg-gray-100 p-3 border">
                    {Categories.map((category, index)=>

                    <li className="flex items-center text-sm font-medium" key={index}>
                        <div className="w-2 h-2 border border-red-500 rounded-full mr-2"></div>
                            {category}</li>
                    )}
                </ul>
                </div>
             
               
                <div className="w-full md:w-9/12 mt-8 md:mt-0 h-120 relative">
                    <img src={HeroImage} alt ="" className="w-full h-full"/>
                    <div className='absolute top-16 left-8'>
                        <p className="text-gray-600-mb-4"> Let Shop Whole-heartedly</p>
                        <h2 className="text-3xl font-bold"> WELCOME to E-SHOP </h2>
                        <p className="text-xl mt-2.5 font-bold text-gray-800">
                            Millions of Products
                        </p>
                        <button className="bg-red-600 px-8 py-1.5 text-white mt-4 hover:bg-red-700 
                        tranform transition-transform duration-300 hover:scale-105" onClick={handleClick}>SHOP NOW</button>

                    </div>

          
            </div>      
            </div>
            <InfoSection/>
            <CategorySection/>
            <div className ="container mx-auto py-12">
              <h2 className ="text-2xl font-bold mb-6 text-center "> Top Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {products.products.slice(5,10).map(((product)=>(
                  <div>
                  
                    <ProductCard product ={product}/>

                  </div>
                ))) }
              </div>
              </div>
              
    </div>
    <Shop/>
    <About/>
    <Contact/>
     <Footer/>
    </div>
   

  )
}

export default Home

