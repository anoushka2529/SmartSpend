function WasteAlerts() {
  return (
    <div>
      <h1 className="page-title">Waste Alerts</h1>
      <p className="page-subtitle">Detect unnecessary subscriptions and spending patterns</p>

      <div className="alerts-grid">
        <div className="alert-card high-alert">
          <h3>Duplicate Subscription</h3>
          <p>You have multiple active subscriptions for Netflix.</p>
          <span>High Severity</span>
        </div>

        <div className="alert-card medium-alert">
          <h3>High Recurring Expense</h3>
          <p>Adobe Creative Cloud costs ₹3999 per cycle.</p>
          <span>Medium Severity</span>
        </div>

        <div className="alert-card low-alert">
          <h3>Upcoming Renewal</h3>
          <p>Spotify renews within the next 7 days.</p>
          <span>Low Severity</span>
        </div>
      </div>
    </div>
  );
}

export default WasteAlerts;