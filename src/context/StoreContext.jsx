import { createContext, useEffect, useState } from "react";


export const StoreContext = createContext();


const StoreProvider = ({children}) =>{

    const[products,setProducts] = useState([])
    const [cartItems,setCartItems] = useState({})

    useEffect(()=>{
       const fetchProducts = async() =>{
        const res = await fetch('https://fakestoreapi.com/products')

        const data = await res.json()
        setProducts(data)
        console.log(data);
       }
       fetchProducts();
    },[])

    useEffect(()=>{
        console.log(cartItems);
        
    },[cartItems])


    const addToCart = (itemId)=>{
        if(!cartItems[itemId]){
            setCartItems((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId] + 1}))
        }
        
    }

    const removeFromCart= (itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId] - 1}))
    }

    const contextValue = {
        products,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart
    }
    return(
        <StoreContext.Provider value={contextValue}>
          {children}
        </StoreContext.Provider>
    )
}

export default StoreProvider