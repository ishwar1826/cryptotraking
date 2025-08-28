import React, { useContext, useState } from "react";
import { CryptoContex } from "../context/CryptoConetx";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const CoinArea = () => {
  const [isCurrencyDropDownOpen, setIsCurrencyDropDownOpen] = useState(false);

  const { filtercryptos, currentCurrency, setCurrentCurrency } =
    useContext(CryptoContex);

  const HandelCurrencySelect = (selectCurrency) => {
    switch (selectCurrency) {
      case "usd":
        setCurrentCurrency({
          name: "usd",
          symbol: "$",
        });
        break;
      case "eur":
        setCurrentCurrency({
          name: "eur",
          symbol: "€",
        });
        break;
      case "inr":
        setCurrentCurrency({
          name: "inr",
          symbol: "₹",
        });
        break;
      default:
        setCurrentCurrency({
          name: "usd",
          symbol: "$",
        });
    }
    setIsCurrencyDropDownOpen(false);
  };

  return (
    <div className="reletive top-20 inset-0 min-h-screen bg-gradient-to-br from-gray-900 via-gray-900/95 to-gray-900/50 text-white px-4 sm:px-[5%] py-6 md:py-10 z-0 overflow-auto">
      <div className="text-center mb-8 md:mb-12 space-y-4 group relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 blur-3xl opacity-30 animate-pulse-slow" />
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent animate-gradient-x leading-tight">
          Crypto <br />
          <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl bg-gradient-to-r from-cyan-400 to-emerald-300 bg-clip-text text-transparent">
            Market Intelligence
          </span>
        </h1>
        <p class="text-gray-300/80 max-w-xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
          {" "}
          track real-time crypto market metrics with advanced analytics and
          <span class="bg-gradient-to-r from-emerald-400/80 to-cyan-400/80 bg-clip-text text-transparent mx-2">
            nural network predictions
          </span>
        </p>
      </div>
      <div
        class="hidden md:grid grid-cols-5 text-sm py-4 px-4 mb-2 bg-gray-800/40 backdrop-blur-lg rounded-xl
      border border-emerald-500/20 "
      >
        <p class="text-emerald-400/90">Rank</p>
        <p class="text-cyan-400/90">Coins</p>
        <div
          class="relative flex items-center gap-1 cursor-pointer group"
          onClick={() => setIsCurrencyDropDownOpen(!isCurrencyDropDownOpen)}
        >
          <span>price</span>
          <div class="flex items-center gap-1">
            <span class="text-emerald-400/90">({currentCurrency.symbol})</span>
            <ChevronDown
              className={`w-4 h-5 text-cyan-400/80 transition-transform ${
                isCurrencyDropDownOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
        <p class="text-center">24H flux</p>
        <p class="text-right">Market Cap</p>
      </div>
      {isCurrencyDropDownOpen && (
        <div class="relative bg-gray-800/95 backdrop-blur-xl rounded-lg border border-emerald-500/20 shadow-2xl z-50">
          {["usd", "eur", "inr"].map((code) => (
            <div
              key={code}
              class="px-4 py-3 hover:bg-emerald-600/30 transition-colors cursor-pointer flex items-center gap-2"
              onClick={() => HandelCurrencySelect(code)}
            >
              <span class="text-emerald-400/80">
                {code === "usd" ? "$" : code === "eur" ? "€" : "₹"}
              </span>
              <span class="text-gray-100">{code.toLocaleUpperCase()}</span>
            </div>
          ))}
        </div>
      )}
      <div class="space-x-3 relative z-10  ">
        {filtercryptos.slice(0, 12).map((item) => (
          <Link
            to={`/crypto/${item.id}`}
            key={item.id}
            class="block p-4  bg-gray-800/30  backdrop-blur-md hover:bg-gray-700/40 border border-emerald-500/10 hover:border-cyan-500/ 30 transition-all duration-300 group "
          >
            <div class="md:hidden space-y-3">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3 ">
                 <span className="text-emerald-400/80 text-sm lg:text-base w-16 text-center inline-block">
  #{item.market_cap_rank}
</span>

                  <img
                    src={item.image}
                    alt="item.name"
                    class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 p-0.5"
                  />
                </div>
                <div class="">
                  <p class="font-medium to-gray-100 sm:text-base text-sm">
                    {item.name}
                  </p>
                  <p class="text-xs sm:sm to-cyan-400/80 mt-0.5">
                    {item.symbol.toUpperCase()}
                  </p>
                </div>
              </div>
              <div className={`text-right`}>
                <p class="text-sm sm:text-base to-gray-100">
                  {currentCurrency.symbol}
                  {item.current_price.toLocaleString()}
                </p>
              </div>
              <div class="flex items-center justify-between pt-2 border-t bg-emerald-500/10">
                <div
                  className={`flex items-center gap-1 text-sm sm:text-base ${
                    item.price_change_percentage_24h > 0
                      ? "to-emerald-400"
                      : "text-red-500"
                  }`}
                >
                  <span class="">
                    {item.price_change_percentage_24h > 0 ? "▲" : "▼"}
                  </span>
                  {Math.abs(item.price_change_percentage_24h).toFixed(2)}%
                </div>
                <div class="text-right">
                  <p class="text-sm sm:text=base to-gray-100">
                    {currentCurrency.symbol}
                    {item.market_cap.toLocaleString()}
                  </p>
                  <p class="text-xs sm:text-sm text-emerald-400/60 mt-0.5">
                    Vol:{currentCurrency.symbol}
                    {item.total_volume.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
            <div class="hidden md:grid grid-cols-5 gap-4 items-center
            ">
              <span class="text-emerald-400/80 text-sm
              lg:text-base">
                #{item.market_cap_rank}

              </span>
              <div class="flex items-center gap-3"> 
                <img src={item.image} alt={item.name} class="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 p-0.5"/>
               <div>
                 <p class="font-medium text-gray-100 text-base lg:text-lg" >
                  {item.name}
                </p>
                <p class="text-sm lg:text-base text-cyan-400/80" >
                  {item.symbol.toUpperCase()}
                </p>
               </div>
               
              </div>
              <div class="flex items-center gap-1">
                <span class="text-cyan-400/80">  
                {currentCurrency.symbol}
                  
                </span>
                <span class="text-gray-100">
                  {item.current_price.toLocaleString()}
                </span>
              </div>
              <div className={`text-center px-2 py-1 rounded-full text-sm lg:text-base ${item.price_change_percentage_24h>0?'text-emerald-500 bg-emerald-500/50':'bg-red-600 text-red-400'}`}>
               
                    {item.price_change_percentage_24h > 0 ? "▲" : "▼"}
                      {Math.abs(item.price_change_percentage_24h).toFixed(2)}%
                 
              </div>
                 <div class="text-right">
                  <p class="text-sm lg:text=base to-gray-100">
                    {currentCurrency.symbol}
                    {item.market_cap.toLocaleString()}
                  </p>
                  <p class="text-xs lg:text-lg text-emerald-400/60 mt-0.5">
                    Vol:{currentCurrency.symbol}
                    {item.total_volume.toLocaleString()}
                  </p>
                </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CoinArea;
