import { Link } from "react-router-dom";
import walletLogo from "../assets/wallet.png";
function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">

    <img
      src={walletLogo}
      alt="SmartSpend"
      className="sidebar-wallet-logo"
    />

    <h2 className="sidebar-logo">
      SmartSpend
    </h2>

</div>

      <Link to="/dashboard">📊 Dashboard</Link>
      <Link to="/expense">➕ Add Expense</Link>
      <Link to="/subscription">📅 Add Subscription</Link>
      <Link to="/budget">💼 Budget</Link>
      <Link to="/waste-alerts">🔔 Waste Alerts</Link>
      <Link to="/profile">👤 Profile</Link>
      <Link to="/reports">📄 Reports</Link>
    </div>
  );
}

export default Sidebar;