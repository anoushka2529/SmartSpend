import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

function WasteAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [summary, setSummary] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`${API_BASE_URL}/waste/alerts/${userId}`)
      .then((res) => res.json())
      .then((data) => setAlerts(data))
      .catch((err) => console.log(err));

    fetch(`${API_BASE_URL}/dashboard/summary/${userId}`)
      .then((res) => res.json())
      .then((data) => setSummary(data))
      .catch((err) => console.log(err));
  }, [userId]);

  const highCount = alerts.filter((a) => a.severity === "High").length;
  const mediumCount = alerts.filter((a) => a.severity === "Medium").length;

  const getAlertIcon = (type) => {
    if (type.includes("Duplicate")) return "🔁";
    if (type.includes("Recurring")) return "💳";
    if (type.includes("Spike")) return "📈";
    return "⚠️";
  };

  const getAlertClass = (severity) => {
    if (severity === "High") return "waste-card waste-high";
    if (severity === "Medium") return "waste-card waste-medium";
    return "waste-card waste-low";
  };

  return (
    <div>
      <div className="waste-hero">
        <div>
          <h1>Waste Alerts</h1>
          <p>
            AI-powered insights that highlight overspending, duplicate services,
            and high recurring costs.
          </p>
        </div>

        
      </div>

      <div className="dashboard-cards">
        <div className="summary-card">
          <p>Total Alerts</p>
          <h2>{alerts.length}</h2>
          <span className="orange-text">Detected by ML service</span>
        </div>

        <div className="summary-card">
          <p>High Severity</p>
          <h2 className="red-text">{highCount}</h2>
          <span className="red-text">Act immediately</span>
        </div>

        <div className="summary-card">
          <p>Medium Severity</p>
          <h2 className="orange-text">{mediumCount}</h2>
          <span>Review soon</span>
        </div>

        <div className="summary-card">
          <p>Recurring Spend</p>
          <h2>₹{summary?.totalSubscriptionCost || 0}</h2>
          <span className="green-text">Subscription cost</span>
        </div>
      </div>

      {alerts.length === 0 ? (
        <div className="empty-alert-box improved-empty">
          <h3>🎉 No waste detected</h3>
          <p>
            Your expenses and subscriptions look healthy right now.
            Keep tracking regularly to catch future spending leaks.
          </p>
        </div>
      ) : (
        <div className="waste-grid">
          {alerts.map((alert, index) => (
            <div className={getAlertClass(alert.severity)} key={index}>
              <div className="waste-card-top">
                <div className="waste-icon">
                  {getAlertIcon(alert.alertType)}
                </div>

                <span className="severity-pill">
                  {alert.severity}
                </span>
              </div>

              <h3>{alert.alertType}</h3>

              <p>{alert.message}</p>

      
            </div>
          ))}
        </div>  
      )}
      {alerts.some(alert => alert.alertType.includes("Recurring")) && (

<div className="solution-grid">

{alerts.some(alert => alert.alertType.includes("Recurring")) && (

<div className="recurring-solution-card">

    <div className="recurring-card-header">
        <div className="recurring-icon">💳</div>
        <h3>Solution: High Recurring Cost</h3>
    </div>

    <div className="solution-points">

        <div className="solution-item">
             Cancel rarely used subscriptions
        </div>

        <div className="solution-item">
             Downgrade premium plans
        </div>

        <div className="solution-item">
             Set monthly subscription limits
        </div>

        <div className="solution-item">
             Compare recurring cost with budget
        </div>

    </div>

</div>

)}

{alerts.some(alert => alert.alertType.includes("Duplicate")) && (

<div className="recurring-solution-card">

    <div className="recurring-card-header">
        <div className="recurring-icon">🔁</div>
        <h3>Solution: Duplicate Subscription Risk</h3>
    </div>

    <div className="solution-points">

        <div className="solution-item">
             Remove duplicate services
        </div>

        <div className="solution-item">
             Compare features before paying
        </div>

        <div className="solution-item">
             Share family plans if possible
        </div>

        <div className="solution-item">
             Keep only one service for each use case
        </div>

    </div>

</div>

)}

{alerts.some(alert => alert.alertType.includes("Spike")) && (

<div className="recurring-solution-card">

    <div className="recurring-card-header">
        
        <h3>Solution: Spending Spike</h3>
    </div>

    <div className="solution-points">

        <div className="solution-item">
            Review recent expenses
        </div>

        <div className="solution-item">
            Avoid impulse spending
        </div>

        <div className="solution-item">
            Create category spending limits
        </div>

        <div className="solution-item">
            Track spending weekly
        </div>

    </div>

</div>

)}

</div>

)}
    </div>
  );
}

export default WasteAlerts;