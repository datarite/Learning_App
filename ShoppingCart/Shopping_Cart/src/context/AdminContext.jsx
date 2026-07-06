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
    }
  ]);

    const handleLogin = async(userEmail, userPassword) => {
        const result = await LoginPromise(userEmail, userPassword);
        setEmail(result.email);
        setIsLoggedIn(true);
        sessionStorage.setItem("userEmail", result.email);
        sessionStorage.setItem("isLoggedIn", "true");
    }

    
    const addToCart = (product) => {
        setCartItems((prevItems) => {
        const existingItems = prevItems.find(item => item.id === product.id && item.size === product.size);
        if(existingItems){
            return prevItems.map(item => item.id === product.id && item.size === product.size ? 
                { ...item, quantity: item.quantity + 1 }
                        : item
            );
        }
        return [...prevItems, { ...product, quantity: 1 }];
        })
    }


    return(
        <AdminContext.Provider value={{email, isLoggedIn, handleLogin}}>
            {children}
        </AdminContext.Provider>
    )
}
export default AdminProvider;