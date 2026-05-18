function Dashboard() {
  return (
    <div>

      <h1 className="page-title">Dashboard</h1>

      <div className="dashboard-cards">

        <div className="summary-card">
          <p>Total Expenses</p>
          <h2>₹24,650</h2>
          <span className="red-text">+12% from last month</span>
        </div>

        <div className="summary-card">
          <p>Subscriptions</p>
          <h2>₹3,450</h2>
          <span className="green-text">+5% from last month</span>
        </div>

        <div className="summary-card">
          <p>Budget Used</p>
          <h2>68%</h2>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <span>of ₹50,000</span>
        </div>

        <div className="summary-card">
          <p>Waste Alerts</p>
          <h2 className="orange-text">5</h2>
          <span className="orange-text">Needs your attention</span>
        </div>

      </div>

      <div className="dashboard-grid">

        <div className="chart-card large-card">
          <div className="card-header">
            <h3>Monthly Expenses</h3>
            <button>This Month</button>
          </div>

          <div className="fake-line-chart">
            <div></div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Expenses by Category</h3>

          <div className="category-content">
            <div className="donut-chart"></div>

            <div className="legend">
              <p><span></span> Food & Dining 30%</p>
              <p><span></span> Shopping 20%</p>
              <p><span></span> Transport 15%</p>
              <p><span></span> Entertainment 15%</p>
              <p><span></span> Bills & Utilities 10%</p>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Upcoming Renewals</h3>

          <div className="list-item">
            <div className="brand-icon">N</div>
            <div>
              <h4>Netflix</h4>
              <p>May 28, 2026</p>
            </div>
            <strong>₹649</strong>
          </div>

          <div className="list-item">
            <div className="brand-icon green-bg">S</div>
            <div>
              <h4>Spotify</h4>
              <p>May 30, 2026</p>
            </div>
            <strong>₹119</strong>
          </div>
        </div>

        <div className="chart-card">
          <h3>Recent Transactions</h3>

          <div className="list-item">
            <div className="brand-icon orange-bg">F</div>
            <div>
              <h4>Food</h4>
              <p>Today</p>
            </div>
            <strong className="red-text">-₹450</strong>
          </div>

          <div className="list-item">
            <div className="brand-icon blue-bg">S</div>
            <div>
              <h4>Shopping</h4>
              <p>Yesterday</p>
            </div>
            <strong className="red-text">-₹1200</strong>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;