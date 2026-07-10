import { useState, useContext, forwardRef } from "react";
import { AdminContext } from "../context/AdminContext";

function CheckOut() {

    const {cartItems} = useContext(AdminContext);

    const [receiveMethod, setReceiveMethod] = useState("delivery");
    const [ formData, setFormData ] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phoneno: "",
        address: "",
        city: "",
        postCode: "",
        state: "",
        country: ""
    });
const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name] : value }));
    }

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
    }

const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.firstname?.trim() || !formData.address?.trim()){
        alert("Please Enter Your Details!");
        return;
    }
    const orderPayload = {
            receiveMethod,
            subtotalPaid: calculateSubtotal(),
            shippingAddress: formData
        };
        console.log("Processing Order Payment:", orderPayload);
        alert(`Payment of $${orderPayload.subtotalPaid.toFixed(2)} processed successfully for ${formData.firstname}!`);
        setFormData({
            firstname: "",
            lastname: "",
            email: "",
            phoneno: "",
            address: "",
            city: "",
            postCode: "",
            state: "",
            country: ""
        });
    }

    return(
        <>
        <style>{`
            .checkout-input::placeholder {
                color: black !important;
                opacity: 0.8;
                font-weight: 400;
            }
        `}</style>
        <div className="container-fluid py-5 bg-white">
            <div className="row">
        <div className="col-12 col-md-6 px-4">
            <h3 className="fw-bold text-dark mb-4 fs-4 text-center text-md-start">
                Enter Your Name and Address
            </h3>
        <div className="row g-3">
            <div className="col-md-6">
            <input
                type="text"
                name="firstname"
                placeholder="First Name"
                value={formData.firstname}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
               
                required/>
            </div>
            <div className="col-md-6">
            <input
                type="text"
                name="lastname"
                placeholder="Last Name"
                value={formData.lastname}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            <div className="col-md-6">
            <input
                type="text"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            <div className="col-md-6">
            <input
                type="text"
                name="phoneno"
                placeholder="Phone No"
                value={formData.phoneno}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            <div className="col-md-12">
            <textarea
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            <div className="col-md-6">
            <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            
            <div className="col-md-6">
            <input
                type="text"
                name="postCode"
                placeholder="PostCode"
                value={formData.postCode}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            <div className="col-md-6">
            <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
            <div className="col-md-6">
            <input
                type="text"
                name="country"
                placeholder="Country"
                value={formData.country}
                onChange={handleInputChange}
                className="form-control py-2 px-3 border border-secondary-subtle rounded-3 text-dark shadow-none fs-6"
                required/>
            </div>
             
                    <div className="d-flex gap-3 mb-5">
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="btn px-4 py-2.5 fw-semibold rounded-3 text-center transition-none"
                            style={{
                                backgroundColor: "#4F46E5" ,
                                color:  "#FFFFFF",
                                border:  "1px solid #4F46E5" ,
                                minWidth: "140px",
                                marginLeft: "35%",
                                marginTop: "1rem"
                            }}
                        >
                            Place Order(${calculateSubtotal().toFixed(2)})
                        </button>

                        {/* <button
                            type="button"
                            onClick={() => setReceiveMethod("cod")}
                            className="btn px-4 py-2.5 fw-semibold rounded-3 text-center transition-none"
                            style={{
                                backgroundColor: receiveMethod === "cod" ? "#4F46E5" : "#FFFFFF",
                                color: receiveMethod === "cod" ? "#FFFFFF" : "#1F2937",
                                border: receiveMethod === "cod" ? "1px solid #4F46E5" : "1px solid #E5E7EB",
                                minWidth: "180px"
                            }}
                        >
                            Cash On Delivery
                        </button> */}
                    </div>
            
            </div>
            </div>
           
        </div>
        
        </div>
        </>
    )
}

export default CheckOut;