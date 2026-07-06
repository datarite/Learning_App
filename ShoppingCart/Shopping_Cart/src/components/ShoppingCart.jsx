import { useState,useContext } from "react";
import { AdminContext } from '../context/AdminContext';
import { useNavigate } from "react-router-dom";


function ShoppingCart() {
    const { isLoggedIn } = useContext(AdminContext);
    const navigate  = useNavigate();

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
    
const updateQuantity = (id, amount) => {
    setCartItems(prevItems => 
        prevItems.map(item => 
            item.id === id ?
            {... item, quantity: Math.max(1, item.quantity + amount)} : item
        )
    )
  }


    const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  }

  const cartSubtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if(isLoggedIn){
        navigate("/checkout")
    }
    else{
        
          alert ("Please login to your account to complete checkout!"); 
    }
  }
    return(
        <>
        <div className="container py-5 bg-white">
            <h2 className="text-center fw-bold" style= {{fontSize: "2rem"}}>
                My Shopping Cart
            </h2>
            <div className="w-100 max-auto" style={{ maxWidth: "100%"}}>
                <div className="row text-secondary px-3 py-2 bg-light rounded text-uppercase small fw-semibold tracking-wider mb-2">
                    <div className="col-5">Product</div>
                    <div className="col-2 text-center">Size</div>
                    <div className="col-3 text-center">Quantity</div>
                    <div className="col-2 text-end pe-4">Price</div>
                </div>
               {cartItems.length === 0 ? (
          <div className="text-center text-muted py-5 fs-5">Your cart is empty!</div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="row align-items-center border-bottom px-3 py-4">
              
              {/* Product Info Column */}
              <div className="col-5 d-flex align-items-center">
                <div 
                  className="rounded p-2 d-flex align-items-center justify-content-center me-3" 
                  style={{ width: '90px', height: '90px', backgroundColor: '#F8F9FA' }}
                >
                  <img src={item.image} alt={item.name} className="img-fluid rounded" style={{ maxHeight: '100%', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="fw-bold m-0 text-dark mb-1">{item.name}</h6>
                  <small className="text-muted small d-block">Product ID: {item.id}</small>
                </div>
              </div>

              {/* Size Column */}
              <div className="col-2 text-center fw-semibold text-dark">{item.size}</div>

              {/* Quantity Selector Column */}
              <div className="col-3 d-flex align-items-center justify-content-center">
                <button onClick={() => updateQuantity(item.id, -1)} className="btn btn-link text-decoration-none text-dark p-0 px-2 fs-5 lh-1">&mdash;</button>
                <span className="d-inline-flex align-items-center justify-content-center border rounded-circle mx-2 fw-semibold text-dark fs-6" 
                      style={{ width: '42px', height: '42px' }}>
                  {String(item.quantity).padStart(2, '0')}
                </span>
                <button onClick={() => updateQuantity(item.id, 1)} className="btn btn-link text-decoration-none text-dark p-0 px-2 fs-5 lh-1">&#43;</button>
              </div>

              {/* Price & Action Column */}
              <div className="col-2 d-flex align-items-center justify-content-end text-end pe-3">
                <span className="fw-bold text-dark me-4">${item.price.toFixed(2)}</span>
                <button onClick={() => removeItem(item.id)} className="btn btn-link p-0 text-muted border-0 text-decoration-none" 
                        style={{ fontSize: '1.25rem', lineHeight: '1' }}>&times;</button>
              </div>

            </div>
          ))
         
        )}
         <div className="row justify-content-end mt-4 pe-3">
                <div className="col-md-4 text-end">
                  <div className="d-flex justify-content-between border-top pt-3">
                    <span className="fs-5 fw-semibold text-secondary">Subtotal:</span>
                    <span className="fs-4 fw-bold text-dark">${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <button className="btn btn-dark w-100 mt-3 py-2 fw-semibold rounded-pill"
                          onClick={handleCheckout}
                          disabled={cartItems.length === 0}>
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
        </div>
        </>
    )
}
export default ShoppingCart;