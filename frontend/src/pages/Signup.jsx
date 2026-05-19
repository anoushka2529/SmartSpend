import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
import walletLogo from "../assets/wallet.png";
import Toast from "../components/Toast";

function Signup(){
  const navigate = useNavigate();

  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [password,setPassword] = useState("");
  const [toast,setToast] = useState({ message:"", type:"" });

  const showToast = (message,type = "success") => {
    setToast({ message,type });

    setTimeout(() => {
      setToast({ message:"", type:"" });
    },3000);
  };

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
    if(!fullName || !email || !phone || !password){
      showToast("Please fill all fields","error");
      return;
    }

    if(!isValidEmail(email)){
      showToast("Please enter a valid email","error");
      return;
    }

    if(!isValidPhone(phone)){
      showToast("Phone number must contain 10 digits","error");
      return;
    }

    if(!isValidPassword(password)){
      showToast("Password needs uppercase, lowercase, number and special character","error");
      return;
    }

    try{
      const response = await fetch(`${API_BASE_URL}/auth/signup`,{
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
      });

      const data = await response.text();

      if(data === "Signup successful"){
        showToast("Signup successful. Please login.","success");

        setTimeout(() => {
          navigate("/");
        },1000);
      }else{
        showToast(data,"error");
      }

    }catch(error){
      console.log(error);
      showToast("Unable to connect to backend","error");
    }
  };

  return(
    <div className="login-container">

      <Toast message={toast.message} type={toast.type} />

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