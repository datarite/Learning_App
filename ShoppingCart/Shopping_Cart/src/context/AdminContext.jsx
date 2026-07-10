import { createContext, useState } from "react";

export const AdminContext = createContext();

function LoginPromise(email, password) {
    return new Promise((resolve, reject) => {
        if(email === "shopsy@gmail.com" && password === "123123"){
            resolve({success: true, email: email});
        }
        else if(email === "" && password === ""){
            reject(new Error("Please Enter Your Details!"));
        }
        else{
            reject(new Error("Invalid Email or Password!"));
        }
    })
}


function AdminProvider({children}) {
    const [email, setEmail] = useState(() => sessionStorage.getItem("email" || ""));
    const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem("isLoggedIn") === "true");

    const [cartItems, setCartItems] = useState([
    {
      id: "4553458120",
      name: "Beige Casual Shirt for Women",
      size: "L",
      quantity: 1,
      price: 50.00,
      image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcScfIReQmsu_U0ykeTjL2pi8cWBMHFba_hrX12A8laIqBilCFAqdaJLcrV7281YDq3Jv9974gll9ogG9THTX0gVcxeqeWqImAx2oNxd"
    },
    {
      id: "8953458747",
      name: "Blue T-shirt for Men",
      size: "M",
      quantity: 2,
      price: 50.00,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRnpJed4ALsOjDzPylKZTCV6mEHZzBLWyVAyUjQS6qCtPekAoBBcdHokFc9SPkwdxmNTd2kt9r04yK9AFt6KhzWGs8agsJifK-tNe0cAQ"
    },
    {
      id: "2011458796",
      name: "Blue Shirt for Men",
      size: "XL",
      quantity: 2,
      price: 50.00,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: "3438569015",
      name: "Printed T-Shirt for Boys",
      size: "26",
      quantity: 1,
      price: 100.00,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQvMtfaSWSbtpWqmiV3yaWvIfxZY7PVBr5MriGBiQ1jJc0-QJxWC4kbZ7L7XfTqrCW4oFKL6CHQH7wgeWcw_yV4FW27J5W4VBQRHtqj12tMuPmVVrDJCX1XmQ"
    }
  ]);
    
const updateQuantity = (id, amount) => {
    setCartItems(prevItems => 
        prevItems.map(item => 
            item.id === id ?
            {... item, quantity: Math.max(0, item.quantity + amount)} : item
        )
    )
  }


    const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  }

    const handleLogin = async(userEmail, userPassword) => {
        const result = await LoginPromise(userEmail, userPassword);
        setEmail(result.email);
        setIsLoggedIn(true);
        sessionStorage.setItem("userEmail", result.email);
        sessionStorage.setItem("isLoggedIn", "true");
    }


    return(
        <AdminContext.Provider value={{email, isLoggedIn, handleLogin, cartItems, updateQuantity, removeItem}}>
            {children}
        </AdminContext.Provider>
    )
}
export default AdminProvider;