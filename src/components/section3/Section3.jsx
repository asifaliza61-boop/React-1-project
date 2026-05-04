import React from "react";

const Section3 = ({ cart, removeFromCart }) => {
  const total = cart.reduce((acc, item) => {
    return acc + parseFloat(item.price.slice(1)) * item.qty;
  }, 0);

  const itemCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">

     
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Cart</h1>
        <p className="text-gray-400 text-sm">Review your items before checkout</p>
      </div>

      {cart.length === 0 ? (

        
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
          <div className="text-5xl mb-4">🛒</div>
          <p className="text-gray-400 text-lg">Your cart is empty</p>
        </div>

      ) : (
        <div className="max-w-2xl mx-auto">

          
          <p className="text-center text-xs text-gray-400 bg-gray-100 rounded-full py-1 px-4 w-fit mx-auto mb-6">
            {itemCount} item{itemCount !== 1 ? "s" : ""} in cart
          </p>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

           
            {cart.map((item, index) => {
              const subtotal = (parseFloat(item.price.slice(1)) * item.qty).toFixed(2);
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 px-5 py-4 ${
                    index !== cart.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-xl border border-gray-100 flex-shrink-0"
                  />

                
                  <div className="flex-1 min-w-0">
                    <h2 className="text-sm font-semibold text-gray-800 truncate">{item.name}</h2>
                    <p className="text-xs text-gray-400 mt-0.5">{item.price} each</p>
                  </div>

                 
                  <div className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                    <span className="text-xs font-medium text-gray-500">x{item.qty}</span>
                  </div>

                  
                  <span className="text-sm font-semibold text-gray-700 w-16 text-right">
                    ${subtotal}
                  </span>

                 
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-400 hover:bg-red-100 hover:text-red-500 transition-all text-sm flex-shrink-0"
                  >
                    ✕
                  </button>
                </div>
              );
            })}

          
            <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Order total</p>
                <p className="text-2xl font-bold text-gray-800">${total.toFixed(2)}</p>
              </div>

              <button className="bg-[#d97967] hover:bg-[#c56755] active:scale-95 transition-all text-white font-semibold text-sm px-6 py-3 rounded-xl">
                Proceed to checkout
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Section3;