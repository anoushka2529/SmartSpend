import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (data.message === "Login successful") {
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("fullName", data.fullName);
        localStorage.setItem("email", data.email);

        navigate("/dashboard");
      } else {
        alert(data.message);
      }

    } catch (error) {
      alert("Unable to connect to backend");
      console.log(error);
    }
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <h1>SmartSpend</h1>

        <h2>
          Track Smarter.
          <br />
          Spend Better.
        </h2>

        <p>
          Manage your expenses, subscriptions,
          set budgets and cut unnecessary spending.
        </p>
      </div>

      <div className="login-card">
        <h2>Welcome Back!</h2>
        <p>Login to continue</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="remember">
          <label>
            <input type="checkbox" />
            Remember me
          </label>

          <span>Forgot Password?</span>
        </div>

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have an account? Sign up
        </p>
      </div>

    </div>
  );
}

export default Login;