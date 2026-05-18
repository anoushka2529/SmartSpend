import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const fullName = localStorage.getItem("fullName") || "User";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="navbar-title">

   <h3>Welcome Back 👋</h3>
   <span>Track your spending and stay ahead of waste</span>

</div>

      <div className="nav-right">
        <div className="profile-box" onClick={() => setOpen(!open)}>
          <div className="avatar">
            {fullName.charAt(0)}
          </div>

          <span>Hello, {fullName}</span>
          <span>⌄</span>
        </div>

        {open && (
          <div className="profile-dropdown">
            <p onClick={() => navigate("/profile")}>View Profile</p>
            <p className="logout" onClick={handleLogout}>Logout</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;