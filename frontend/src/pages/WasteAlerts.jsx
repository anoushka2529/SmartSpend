import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

function WasteAlerts() {
  const [alerts, setAlerts] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`${API_BASE_URL}/waste/alerts/${userId}`)
      .then((res) => res.json())
      .then((data) => setAlerts(data))
      .catch((err) => console.log(err));
  }, [userId]);

  const getAlertClass = (severity) => {
    if (severity === "High") return "alert-card high-alert";
    if (severity === "Medium") return "alert-card medium-alert";
    return "alert-card low-alert";
  };

  return (
    <div>
      <h1 className="page-title">Waste Alerts</h1>
      <p className="page-subtitle">
        Detect unnecessary subscriptions and spending patterns
      </p>

      {alerts.length === 0 ? (
        <div className="empty-alert-box">
          <h3>No waste alerts found 🎉</h3>
          <p>Your subscriptions and recurring expenses look healthy.</p>
        </div>
      ) : (
        <div className="alerts-grid">
          {alerts.map((alert, index) => (
            <div className={getAlertClass(alert.severity)} key={index}>
              <h3>{alert.alertType}</h3>
              <p>{alert.message}</p>
              <span>{alert.severity} Severity</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WasteAlerts;