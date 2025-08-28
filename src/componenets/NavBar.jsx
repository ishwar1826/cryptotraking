import React, { useContext, useState } from "react";
import { Coins, Search } from "lucide-react";
import { CryptoContex } from "../context/CryptoConetx";
import { list } from "postcss";
const Navbar = () => {
  const [input, steInput]=useState("")
   const [filterCoin, setFilterCoin]=useState([])
   const {cryptolist=[],setSerchTerm}=useContext(CryptoContex)
   const handleSubmit=(e)=>{
   e.preventDefault();
    setFilterCoin([]);
    setSerchTerm(input);


   }

   const inputhandeler=(e)=>{
    const value= e.target.value;
    steInput(value);
    if(value===""){
      setSerchTerm("");
      setFilterCoin([]);

    }
    else{
      const suggetion=cryptolist.filter((coin)=>coin.name.toLowerCase().includes(value.toLowerCase()))
      setFilterCoin(suggetion.slice(0,5))
    }

   }

  
 

  return (
    <nav
      class=" flex flex-wrap md:flex-nowrap items-center justify-between gap-4 px-[5%] md:px[8%] lg:px-[10%]
        py-5 bg-gray-900/80 backdrop-blur-md border-b border-gray-700/30 sticky top-0 z-50"
    >
      <a
        href=""
        class=" order-1 flex-shrink-0 flex items-center gap-2 hover:scale-105
             transition-transform"
      >
        <Coins class="w-8 h-8 text-emerald-400 drop-shadow-sm[0_0_8px(74,222,128,0.6)] " />
        <span class="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400  bg-clip-text text-transparent">
          CryptoTracker
        </span>
      </a>
      <form
        
        onSubmit={handleSubmit}
        class=" order-3 w-full md:order-2md:w-auto flex-1 max-w-2xl mx-0 md:mx-4 relative"
      >
        <div class="reletive-group">
          <div class="absolute -inset-0.5 bg-gradient-to-r from-emerald-600/40 to-cyan-500/40 rounded-full blur opacity-30 group-hover:opacity-30 transition-duration-300"></div>
          <div class="relative flex items-center">
            <input value={input} onChange={inputhandeler} type="text" placeholder="Serach" class="w-full px-6 py-3 bg-gray-800/60 border border-gray-600/30 rounded-full focus:outline-none focus-ring-2 focus:ring-emerald-500/50 placeholder:gray-400 text-gray-200 backdrop-blur-sm"/>
            <button class="z-1 relative left-4 top-0 text-white rounded-full hover:scale-105 transition-all" type="submit"><Search class="w-4 h-4 pointer-events-none"/></button>
          </div>
        </div>
        {
          filterCoin.length>0 &&(
            <ul class="absolute w-full bg-gray-800/95 border border-gray-700 mt-2 rounded-lg shadow-xl z-10 backdrop-blur-md">
              {
                filterCoin.map((coin,idx)=>(
                  <li key={idx} className="px-4 py-2 hover:bg-emerald-600/30 cursor-pointer text-gray-100" onClick={()=>{
                    steInput(coin.name);
                    setFilterCoin([])
                  }}>{coin.name}</li>

                ))
              }
            </ul>
          )
        }
      </form>
    </nav>
  );
};
export default Navbar;
