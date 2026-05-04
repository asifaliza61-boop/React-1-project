import React, { useState } from 'react'
import Card from './Card'

const Section2 = ({ products, addToCart }) => {

  const [search, setSearch] = useState('')

 
  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='bg-[#f3f3f3] min-h-screen py-10'>

      <h1 className="text-4xl text-center font-medium">
        Only the Highest Quality Ingredients
      </h1>

      <p className="text-center text-lg mt-3">
        In fact, we grow most of them ourselves on our 17-acre farm!
      </p>

     
<div className="flex justify-center mt-12 mb-6">
  

  <div className="relative w-full max-w-md group">
    

    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#d97967] transition-colors duration-300">
      <i className="ri-search-line text-xl"></i>
    </div>

   
    <input 
      type="text" 
      placeholder="Search for fresh pickles, veggies..." 
      className="w-full pl-12 pr-4 py-3 text-lg bg-white border border-gray-200 rounded-full shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 placeholder:font-light focus:border-[#d97967] focus:ring-2 focus:ring-[#d97967]/20 focus:shadow-md"
      value={search}
      onChange={(e) => setSearch(e.target.value)} 
    />
    
  </div>
</div>

  

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 max-w-7xl mx-auto">
        
        
        {filteredProducts.length === 0 ? (
        
          <h2 className="text-2xl text-gray-500 mt-10">No products found...</h2>
        ) : (
          
          filteredProducts.map((item) => {
            return (
              <Card 
                key={item.id}
                product={item} 
                addToCart={addToCart}
              />
            )
          })
        )}

      </div>
    </div>
  )
}

export default Section2
