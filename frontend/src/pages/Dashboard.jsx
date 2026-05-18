import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const monthlyData = [
  { name: "Week 1", amount: 3200 },
  { name: "Week 2", amount: 5800 },
  { name: "Week 3", amount: 4200 },
  { name: "Week 4", amount: 7200 }
];

const sixMonthData = [
  { name: "Dec", amount: 18000 },
  { name: "Jan", amount: 22000 },
  { name: "Feb", amount: 19500 },
  { name: "Mar", amount: 25000 },
  { name: "Apr", amount: 21000 },
  { name: "May", amount: 24650 }
];

const yearlyData = [
  { name: "Jan", amount: 22000 },
  { name: "Feb", amount: 19500 },
  { name: "Mar", amount: 25000 },
  { name: "Apr", amount: 21000 },
  { name: "May", amount: 24650 },
  { name: "Jun", amount: 0 },
  { name: "Jul", amount: 0 },
  { name: "Aug", amount: 0 },
  { name: "Sep", amount: 0 },
  { name: "Oct", amount: 0 },
  { name: "Nov", amount: 0 },
  { name: "Dec", amount: 0 }
];

function Dashboard() {
  const [filter, setFilter] = useState("month");

  const getChartData = () => {
    if (filter === "sixMonths") return sixMonthData;
    if (filter === "year") return yearlyData;
    return monthlyData;
  };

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

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="month">This Month</option>
              <option value="sixMonths">Last 6 Months</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <div className="real-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={getChartData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#10b981"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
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