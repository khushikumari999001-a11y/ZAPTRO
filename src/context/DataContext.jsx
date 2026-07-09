import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const DataContext = createContext();

export const DataProvider = ({children}) => {
  const [data , setData] = useState([]);

  // fetching all product of api

  const fetchAllProducts = async() => {
    try {
      const res = await axios.get('https://fakestoreapi.com/docs')
      // console.log(res);
      const productsData = res.data.products;
      console.log(res)
setData(productsData);
    } catch (error) {
      console.log(error)
    }
  }

  // useEffect(()=>{
  //   fetchAllProducts();
  // },[])
  return (
    <DataContext.Provider value={{data , setData , fetchAllProducts}}>
      {children}
    </DataContext.Provider>
  )
}
