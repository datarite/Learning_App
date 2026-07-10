import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import Login from './components/Login';
import {AdminContext} from './context/AdminContext';
import { useContext } from 'react';
import ShoppingCart from './components/ShoppingCart';
import CheckOut from './components/Checkout';
function Navigator() {
    const { isLoggedIn } = useContext(AdminContext);
    return(
        <>
        
            <nav className="p-3 bg-white shadow-sm mb-4" style={{ fontSize: "18px" }}>
        
            <Link to="/" className="text-decoration-none me-2">Login</Link> | {""}
        
            <Link to="/shoppingcart" className="text-decoration-none ms-2">Shopping Cart</Link> | {""}
        {isLoggedIn && (
            <Link to="/checkout">Checkout</Link>
        )}
            
        </nav>
       
        
        <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/shoppingcart" element={<ShoppingCart/>}/>
            <Route path="/checkout" element={ isLoggedIn ? <CheckOut/> : <Navigate to= "/"/>}/>
        </Routes>
        </>
    )
}

export default Navigator;