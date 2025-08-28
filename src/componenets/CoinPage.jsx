import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CryptoContex } from "../context/CryptoConetx";
import { ArrowDown, ArrowUp, AwardIcon } from "lucide-react";
import AreaChart from "../componenets/AreaChart";

const CoinPage = () => {
  const { cryptoId } = useParams();
  const [coinDetails, setCoinDetails] = useState(null);
  const [chartData, setchartData] = useState(null);
  const [period, setPeriod] = useState("7");
  const [error, setError] = useState(null);
  const { currentCurrency } = useContext(CryptoContex);

  if (!cryptoId) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p>error NO Id</p>
      </div>
    );
  }
  const requestOption = {
    method: "GET",
    headers: {
      accept: "application/json",
      "x-cg-demo-api-key": "CG-PoFKwuCav1cFPRh176pfUmPh",
    },
  };
  useEffect(() => {
    const fetchData = async () => {
      setError(null);
      try {
        const detailsRes = await fetch(
          `https://api.coingecko.com/api/v3/coins/${cryptoId}`,
          requestOption
        );
        if (!detailsRes.ok)
          throw new Error(`error...  ${detailsRes.statusText}`);
        setCoinDetails(await detailsRes.json());
        const chartRes = await fetch(
          `https://api.coingecko.com/api/v3/coins/${cryptoId}/market_chart?vs_currency=${currentCurrency.name}&days=${period}&interval=daily`
        );

        console.log(requestOption);
        if (!chartRes.ok) throw new Error(`error....${chartRes.statusText}`);
        setchartData(await chartRes.json());
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };
    fetchData();
  }, [currentCurrency, cryptoId, period]);

  if (error)
    return (
      <div class="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p>{error}</p>
      </div>
    );

  if (!coinDetails || !chartData) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-gray-900">
        <div class="animate-spin rounded-full h-12 w-12 border border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900/95 to-gray-900 px-4 sm:px-[5%] md:px-[8%] py-6 ">
      <div class="flex flex-col items-center md:flex-row gap-4 mb-6 bg-gray-800 backdrop-blur-lg p-4 rounded-lg border border-emerald-500 ">
        <img
          src={coinDetails.image?.large}
          alt=""
          class="w-16 h-16 md:h-10  rounded-md bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 "
        />
        <div class="text-center md:text-left">
          <h1 class="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            {coinDetails.name}
            <span class="text-xl md:text-2xl ml-2 text-cyan-400/80 block mt-1">
              {coinDetails.symbol?.toUpperCase()}
            </span>
          </h1>
          <p class="mt-1 text-sm text-gray-300/80">
            Rank: #{coinDetails.market_cap_rank}
          </p>
        </div>
      </div>
      <div class="mb-6 bg-gray-800/30 backdrop-blur-md p-4 rounded-xl border-emerald-500/20 ">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
          <h2 class="text-lg font-semibold text-emerald-400/90">
            {currentCurrency.symbol} priceChart
          </h2>
          <div class="relative group ">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              class="bg-gray-800/60 border  border-emerald-500/30 rounded-lg py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50 "
            >
              <option value="1">24H</option>
              <option value="7">7D</option>
              <option value="10">10D</option>
              <option value="30">30D</option>
              <option value="365">1Y</option>
            </select>
            <div class=" absolute -inset-0.5 bg-gradient-to-r from-emerald-600/20 to-cyan-50/20 rounded-lg blur opacity-30 group-hover:opacity-5 transition duration-300 -z-10" />
          </div>
        </div>
        <div class="h-64 md:h-80">
          <AreaChart
            historicalData={chartData}
            currencySymbol={currentCurrency.symbol}
          />
        </div>
      </div>
      <div class="space-y-3 md:hidden">
        <div class=" bg-gray-800/30 backdrop-blur-md p-4 rounded-lg border border-emerald-500/20">
          <div class="flex justify-between items-center">
            <span class="text-sm text-cyan-400/80 ">current price</span>
            <span class="text-lg font-bold text-emerald-400">
              {currentCurrency.symbol}
              {coinDetails.market_data.current_price[
                currentCurrency.name
              ].toLocaleString()}
            </span>
          </div>
        </div>

        <div class=" bg-gray-800/30 backdrop-blur-md p-4 rounded-lg border border-emerald-500/20">
          <div class="flex justify-between items-center">
            <span class="text-sm text-cyan-400/80 ">Market Cap</span>
            <span class="text-lg font-bold text-emerald-400">
              {currentCurrency.symbol}
              {coinDetails.market_data.market_cap[
                currentCurrency.name
              ].toLocaleString()}
            </span>
          </div>
        </div>

        <div class=" bg-gray-800/30 backdrop-blur-md p-4 rounded-lg border border-emerald-500/20">
          <div class=" space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-sm text-cyan-400/80 ">24 High</span>
              <div class="flex items-center text-green-400">
                <ArrowUp />
                {currentCurrency.symbol}
                {coinDetails.market_data.high_24h[
                  currentCurrency.name
                ].toLocaleString()}
              </div>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-cyan-400/80 ">24 low</span>
              <div class="flex items-center text-red-400">
                <ArrowDown />
                {currentCurrency.symbol}
                {coinDetails.market_data.low_24h[
                  currentCurrency.name
                ].toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div class="bg-gray-800/30 backdrop-blur-md p-4 rounded-xl border-emerald-500/20">
          <h3 class="text-sm text-cyan-400/80 mb-2">Current price</h3>
          <p class="text-2xl font-bold text-emerald-400">
            {currentCurrency.symbol}
            {coinDetails.market_data.current_price[
              currentCurrency.name
            ].toLocaleString()}
          </p>
        </div>
        <div class="bg-gray-800/30 backdrop-blur-md p-4 rounded-xl border-emerald-500/20">
          <h3 class="text-sm text-cyan-400/80 mb-2">market cap</h3>
          <p class="text-2xl font-bold text-emerald-400">
            {currentCurrency.symbol}
            {coinDetails.market_data.market_cap[
              currentCurrency.name
            ].toLocaleString()}
          </p>
        </div>

        <div class="bg-gray-800/30 backdrop-blur-md p-4 rounded-xl border-emerald-500/20">
          <h3 class="text-sm text-cyan-400/80 mb-2">24h Range</h3>
          <div class="flex justify-between items-center">
            <div class="flex items-center text-green-400">
              <ArrowUp class="w-5 h-5 mr-1" />
              {currentCurrency.symbol}
              {coinDetails.market_data.high_24h[
                currentCurrency.name
              ].toLocaleString()}
            </div>
            <div class="flex items-center text-red-400">
              <ArrowDown class="w-5 h-5 mr-1" />
              {currentCurrency.symbol}
              {coinDetails.market_data.low_24h[
                currentCurrency.name
              ].toLocaleString()}
            </div>
          </div>
        </div>
      </div>
      <div class="space-y-3 md:space-y-0 md:grid md:grid-cols-2 gap-4">
        <div class="bg-gray-800/30 backdrop-blur-md p-4 rounded-lg md:rounded-xl border-emerald-500/20">
          <div class="flex justify-between items-center">
            <span class="text-sm md:text-base text-emerald-400/90 ">
              24H change
            </span>
            <div class="flex items-center gap-2">
              <span
                className={`text-base md:text-lg ${
                  coinDetails.market_data.price_change_percentage_24h > 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {coinDetails.market_data.price_change_percentage_24h.toFixed(2)}
                %
              </span>
              {coinDetails.market_data.price_change_percentage_24h > 0 ? (
                <ArrowUp class="text-green-400 w-5 h-5" />
              ) : (
                <ArrowDown class="text-red-400 w-5 h-5" />
              )}
            </div>
          </div>
        </div>
        <div class="bg-gray-800/30 backdrop-blur-md p-4 rounded-lg md:rounded-xl border-emerald-500/20">
          <div class="flex justify-between items-center">
            <span class="text-sm md:text-base text-emerald-400/90 ">
              24H volume
            </span>
            <span class="text-lg md:text-xl text-cyan-400 ">
              {currentCurrency.symbol}
              {coinDetails.market_data.total_volume[
                currentCurrency.name
              ].toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinPage;
