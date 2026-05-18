import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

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
  const [summary, setSummary] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`${API_BASE_URL}/dashboard/summary/${userId}`)
      .then((res) => res.json())
      .then((data) => setSummary(data))
      .catch((err) => console.log(err));
  }, [userId]);

  const getChartData = () => {
    if (filter === "sixMonths") return sixMonthData;
    if (filter === "year") return yearlyData;
    return monthlyData;
  };

  const totalExpenses = summary?.totalExpenses || 0;
  const totalSubscriptionCost = summary?.totalSubscriptionCost || 0;
  const monthlyBudget = summary?.monthlyBudget || 0;
  const remainingBudget = summary?.remainingBudget || 0;
  const wasteAlertCount = summary?.wasteAlertCount || 0;

  const budgetUsed =
    monthlyBudget > 0
      ? Math.round((totalExpenses / monthlyBudget) * 100)
      : 0;

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="dashboard-cards">

        <div className="summary-card">
          <p>Total Expenses</p>
          <h2>₹{totalExpenses}</h2>
          <span className="red-text">Current month spending</span>
        </div>

        <div className="summary-card">
          <p>Subscriptions</p>
          <h2>₹{totalSubscriptionCost}</h2>
          <span className="green-text">Total recurring cost</span>
        </div>

        <div className="summary-card">
          <p>Budget Used</p>
          <h2>{budgetUsed}%</h2>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${budgetUsed}%` }}
            ></div>
          </div>

          <span>
            ₹{remainingBudget} remaining of ₹{monthlyBudget}
          </span>
        </div>

        <div className="summary-card">
          <p>Waste Alerts</p>
          <h2 className="orange-text">{wasteAlertCount}</h2>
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
              <p><span></span> Food & Dining</p>
              <p><span></span> Shopping</p>
              <p><span></span> Transport</p>
              <p><span></span> Entertainment</p>
              <p><span></span> Bills</p>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Upcoming Renewals</h3>
          <p className="empty-text">Renewals will be connected next.</p>
        </div>

        <div className="chart-card">
          <h3>Recent Transactions</h3>
          <p className="empty-text">Transactions will be connected next.</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;