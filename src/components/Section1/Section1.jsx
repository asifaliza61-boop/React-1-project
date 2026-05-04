import React from 'react'
import Navbar from './Navbar'
import Herocontent from './Herocontent'
import bgImg from "../../assets/cucumber.png";

const Section1 = ({ cart }) => {
  return (
    <div 
      className="relative h-screen w-full bg-cover bg-center transition-all duration-700" 
      style={{ backgroundImage: `url(${bgImg})` }}
    >
    
      <div className="absolute inset-0 bg-black/30"></div>
      
      <div className="relative z-10">
        <Navbar cart={cart} />
        <Herocontent />
      </div>
    </div>
  )
}

export default Section1;