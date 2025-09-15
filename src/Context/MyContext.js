import { createContext, useState } from "react";

export const MyContext=createContext();

export const MyProvider=(({children})=>{
    const[cardData,SetCardData]=useState({})
    const [adminData,SetadminData]=useState({})
    // from login to admindashboard sending
    const[adminUsername,SetadminUsername]=useState('')

    // change count according to add to cart
    const[count,Setcount]=useState(0)
    return(
        <MyContext.Provider value={{cardData,SetCardData,adminData,SetadminData,adminUsername,SetadminUsername,count,Setcount}}>
            {children}
        </MyContext.Provider>
    )
})