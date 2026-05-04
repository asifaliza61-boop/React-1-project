import React, { useState } from 'react';

const Card = ({ product, addToCart }) => {
  const [qty, setQty] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const handleAdd = () => {
    addToCart(product, qty);
    setIsOpen(false);
  };

  return (
    <>
      
      <div
        onClick={() => setIsOpen(true)}
        className="group relative w-full max-w-[320px] mx-auto bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col cursor-pointer"
      >
        <div className="relative aspect-square overflow-hidden bg-[#f9f9f9] flex items-center justify-center">
          <img
            className="w-3/4 h-3/4 object-contain transition-transform duration-700 group-hover:scale-105"
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <span className="text-[10px] uppercase tracking-widest bg-[#fdf0ee] text-[#d97967] px-2 py-1 rounded-full w-fit mb-2">
            {product.category}
          </span>
          <div className="flex justify-between items-center">
            <h1 className="text-lg font-bold text-gray-800 truncate pr-2">{product.name}</h1>
            <span className="text-lg font-black text-[#d97967] whitespace-nowrap">{product.price}</span>
          </div>
        </div>
      </div>

      
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
        >
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-fade-in">
            
            
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center text-xl transition-all"
              >
                ✕
              </button>
              <span className="absolute bottom-3 left-3 bg-[#d97967] text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
                {product.category}
              </span>
            </div>

           
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-gray-800">{product.name}</h2>
                <span className="text-xl font-black text-[#d97967] ml-2">{product.price}</span>
              </div>

              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {product.description}
              </p>

              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2 border border-gray-100">
                  <button
                    onClick={() => qty > 1 && setQty(qty - 1)}
                    className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-[#d97967] hover:text-white transition-all text-lg font-bold"
                  >
                    -
                  </button>
                  <span className="w-5 text-center font-bold text-base">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-[#d97967] hover:text-white transition-all text-lg font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className="flex-1 bg-[#d97967] text-white font-bold py-3 rounded-xl hover:bg-[#c56755] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <i className="ri-shopping-bag-3-line text-base"></i>
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Card;