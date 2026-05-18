import { useNavigate } from "react-router-dom";

function Login() {

const navigate=useNavigate();

const handleLogin=()=>{

navigate("/dashboard");

};

return(

<div className="login-container">

<div className="login-left">

<h1>SmartSpend</h1>

<h2>
Track Smarter.
<br/>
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
/>

<input
type="password"
placeholder="Password"
/>

<div className="remember">

<label>

<input type="checkbox"/>

Remember me

</label>

<span>

Forgot Password?

</span>

</div>

<button
onClick={handleLogin}
>

Login

</button>

<p>

Don't have an account?

Sign up

</p>

</div>

</div>

)

}

export default Login;