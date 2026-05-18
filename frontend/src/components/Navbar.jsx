import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="navbar">

      <div className="menu-icon">☰</div>

      <div className="nav-right">

        <span className="notification">🔔</span>

        <div className="profile-box" onClick={() => setOpen(!open)}>
          <div className="avatar">
  {localStorage.getItem("fullName")?.charAt(0)}
</div>
          <span>Hello, {localStorage.getItem("fullName")}</span>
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