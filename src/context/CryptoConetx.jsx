import { createContext, useEffect, useState } from "react";
export const CryptoContex = createContext();
const CryptoContexProvider = (props) => {
  const [cryptolist, setCryptolist] = useState([]);
  const [filtercryptos, setFiltercryptos] = useState([]);
  const [serchTerm, setSerchTerm] = useState("");
  const [currentCurrency, setCurrentCurrency] = useState({
    name: "usd",
    symbol: "$",
  });
  // api CG-PoFKwuCav1cFPRh176pfUmPh
  const fetchCryptoData = async () => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        "x-cg-demo-api-key": "CG-PoFKwuCav1cFPRh176pfUmPh",
      },
    };
    try{
        const res=await fetch(
            `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currentCurrency.name}`,
            options
        );
      
        
        const data= await res.json();

        setCryptolist(data);

    }
    catch(err){
        console.error("faild",err)

    }
  };
  useEffect(()=>{
    fetchCryptoData();

  },[currentCurrency]);

  useEffect(()=>{
    if(serchTerm.trim()===""){
        setFiltercryptos(cryptolist)
    }
    else{
        setFiltercryptos(
            cryptolist.filter((c)=>c.name.toLowerCase().includes(serchTerm.toLowerCase()))
        )
    }
  },[cryptolist,serchTerm])

  const contexValue = {
    cryptolist,
    filtercryptos,
    currentCurrency,
    setCurrentCurrency,
    setSerchTerm,
    serchTerm
  };
  return (
    <CryptoContex.Provider value={contexValue}>
      {props.children}
    </CryptoContex.Provider>
  );
};
export default CryptoContexProvider;
