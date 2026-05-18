import { Link } from "react-router-dom";

function Sidebar(){

return(

<div className="sidebar">

<h2>SmartSpend</h2>

<Link to="/dashboard">Dashboard</Link>

<Link to="/expense">Add Expense</Link>

<Link to="/subscription">Subscriptions</Link>

<Link to="/budget">Budget</Link>

<Link to="/waste-alerts">Waste Alerts</Link>

<Link to="/profile">Profile</Link>

</div>

)

}

export default Sidebar;