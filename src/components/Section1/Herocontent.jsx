import React from 'react';

const Herocontent = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center px-4">
      <div className="text-center">
      
        <p className="text-[#ffffff] uppercase tracking-[0.5em] text-sm mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          Pure & Natural
        </p>

      
        <h1 className="text-7xl md:text-8xl font-black text-white leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Pickle <br /> 
          <span className="text-transparent border-text">Perfection</span>
        </h1>

        
        <button className="mt-12 bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-[#d97967] hover:text-white transition-all duration-300 active:scale-95 shadow-xl hover:shadow-[#d97967]/40 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          Shop Harvest
        </button>
      </div>
      
     
      <style dangerouslySetInnerHTML={{ __html: `
        .border-text {
          -webkit-text-stroke: 2px white;
        }
      `}} />
    </div>
  );
};

export default Herocontent;