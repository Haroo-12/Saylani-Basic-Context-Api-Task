import { createContext, useContext, useEffect, useState } from "react";
//  create context
const ThemeContext = createContext() // store
// provider
export const ThemeProvider = ({children}) => {
    const [data, setdata] = useState([])
const getdata =  async()=>{
await fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())            
            .then(json=>setdata(json))
}   
useEffect(()=>{
    getdata()
},[])
    return (
        <ThemeContext.Provider value={{data ,setdata}}>
            {children}
        </ThemeContext.Provider>
    );
};
export const useTheme = () => useContext(ThemeContext);