import { useContext, useState } from 'react';
import { AdminContext } from '../context/AdminContext';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();
//     console.log('Logging in with:', { email, password });
//   };
 const { handleLogin } = useContext(AdminContext);

async function login() {
    try{
        setError("");
        await handleLogin(email, password)
        console.log(email);
        alert("success!")
    } 
    catch (error) {
        setError(error.message);
    }
    finally{
        setEmail("");
        setPassword("");
    }
}

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-warning p-1">
      <div className="w-100" style={{ maxWidth: '380px' }}>
        
        {/* Header Section */}
        <div className="text-center mb-5">
          {/* Shopping Bag Vector Icon */}
          <div className="mx-auto mb-3 text-black" style={{ width: '85px', height: '85px' }}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-100 h-100"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
              <rect x="7" y="12" width="10" height="6" rx="1" strokeWidth="1" />
              <line x1="10" y1="14" x2="14" y2="14" strokeWidth="1" />
              <line x1="10" y1="16" x2="14" y2="16" strokeWidth="1" />
            </svg>
          </div>
          
          {/* Main Title Typography */}
          <h1 
            className="text-white fw-bold m-0 fst-italic lh-1 display-5"
            style={{ fontFamily: 'Georgia, serif' }}>
            Happy Shopping
          </h1>
          </div>

        {/* Form Controls */}
        
            {error && (
                <div className="alert alert-danger d-flex align-items-center py-1" role="alert">
                    <span className="me-2">⚠️</span>
                    <div>{error}</div>
                </div>
                )}
          <div className="mb-3">
            <input
              type="email"
              placeholder="Type Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control form-control-lg border-0 shadow-sm py-3 px-4 rounded-3 text-dark fs-5"
              style={{ minHeight: '60px' }}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              placeholder="Type Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control form-control-lg border-0 shadow-sm py-3 px-4 rounded-3 text-dark fs-5"
              style={{ minHeight: '60px' }}
              required
            />
          </div>

          <button 
            
            className="btn btn-danger btn-lg w-100 fw-medium py-3 shadow-sm rounded-3 fs-4"
            style={{ minHeight: '60px' }}
            onClick={login}>
            Login
          </button>
       

      </div>
    </div>
  );
}

export default Login;