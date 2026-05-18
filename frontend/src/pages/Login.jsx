import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
import walletLogo from "../assets/wallet.png";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async () => {

    if(!email || !password){
      alert("Please fill all fields");
      return;
    }

    try{

      const response = await fetch(
        `${API_BASE_URL}/auth/login`,
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      if(data.userId){

        localStorage.setItem("userId",data.userId);
        localStorage.setItem("fullName",data.fullName);
        localStorage.setItem("email",data.email);
        localStorage.setItem("phone",data.phone);

        navigate("/dashboard");

      }else{
        alert("Invalid email or password");
      }

    }catch(error){
      console.log(error);
      alert("Login failed");
    }

  };

  return (

    <div className="login-container">

      <div className="login-left">

        <div className="logo-container">

          <img
            src={walletLogo}
            alt="SmartSpend"
            className="wallet-logo"
          />

          <h1 className="brand-logo">
            SmartSpend
          </h1>

        </div>

        <p className="brand-tagline">
          Spend Smart. Save More. Live Better.
        </p>

        <div className="feature-list">
          <p>💳 Track your expenses</p>
          <p>📅 Manage subscriptions</p>
          <p>✅ Set budgets</p>
          <p>🔍 Detect subscription waste</p>
        </div>

      </div>

      <div className="login-card">

        <h2>Welcome Back!</h2>

        <p>Login to continue</p>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

       

        <button onClick={handleLogin}>
          Login
        </button>

        <p
          className="link-text"
          onClick={()=>navigate("/signup")}
        >
          Don't have an account? Sign up
        </p>

      </div>

    </div>
  );
}

export default Login;