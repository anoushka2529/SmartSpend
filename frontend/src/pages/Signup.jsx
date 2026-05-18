import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
import walletLogo from "../assets/wallet.png";

function Signup(){

  const navigate = useNavigate();

  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [password,setPassword] = useState("");

  const isValidEmail = (email) =>{
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidPhone = (phone)=>{
    return /^[0-9]{10}$/.test(phone);
  };

  const isValidPassword = (password)=>{
    return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
  };

  const handleSignup = async ()=>{

    if(
      !fullName ||
      !email ||
      !phone ||
      !password
    ){
      alert("Please fill all fields");
      return;
    }

    if(!isValidEmail(email)){
      alert("Please enter valid email");
      return;
    }

    if(!isValidPhone(phone)){
      alert("Phone number must contain 10 digits");
      return;
    }

    if(!isValidPassword(password)){
      alert(
        "Password needs uppercase, lowercase, number and special character"
      );
      return;
    }

    try{

      const response = await fetch(
        `${API_BASE_URL}/auth/signup`,
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            fullName,
            email,
            phone,
            password
          })
        }
      );

      const data = await response.text();

      alert(data);

      if(data==="Signup successful"){
        navigate("/");
      }

    }catch(error){
      console.log(error);
    }

  };

  return(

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

        <h2>Create Account</h2>

        <p>Sign up to get started</p>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e)=>setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <small className="password-hint">
          Password must contain uppercase,
          lowercase, number and special character
        </small>

        <button onClick={handleSignup}>
          Sign Up
        </button>

        <p
          className="link-text"
          onClick={()=>navigate("/")}
        >
          Already have an account? Login
        </p>

      </div>

    </div>
  );
}

export default Signup;