import React, { useState } from "react";

const Navbar = ({ cart }) => {
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="absolute w-full px-16 py-8 flex items-center justify-between text-white z-50">

      <div className="flex text-2xl font-semibold md:hidden cursor-pointer hover:scale-110 transition-transform">
        <i className="ri-menu-fill"></i>
      </div>

      <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
        {["Shop", "Our Story", "Blog"].map((link) => (
          <a
            key={link}
            href="#"
            className="relative group overflow-hidden"
          >
            {link}
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#9f5548] transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>

    
      <h1 className="absolute left-1/2 transform -translate-x-1/2 text-4xl font-black tracking-tighter hover:tracking-normal transition-all duration-500 cursor-default">
        HESTER
      </h1>

      <div className="relative flex items-center gap-2 cursor-pointer group" onClick={() => setShowCart(!showCart)}>
        <div className="relative">
          <i className="ri-shopping-cart-2-fill text-2xl group-hover:text-[#d97967] transition-colors duration-300"></i>
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#d97967] text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
              {cart.length}
            </span>
          )}
        </div>
      </div>

    
      {showCart && (
        <div className="absolute right-10 top-24 w-80 bg-white text-black rounded-2xl shadow-2xl p-5 border border-gray-100 animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Your Cart</h2>
            <i className="ri-close-line cursor-pointer text-xl" onClick={() => setShowCart(false)}></i>
          </div>

          {cart.length === 0 ? (
            <p className="text-gray-400 text-center py-4">Your cart is empty</p>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {cart.map((item, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden">
                    <img src={item.image} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" alt={item.name} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold truncate">{item.name}</p>
                    <p className="text-xs text-[#d97967] font-semibold">{item.price}</p>
                  </div>
                  <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded">x{item.qty}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;