import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Dashboard() {
  const [filter, setFilter] = useState("month");
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);
  const [renewals, setRenewals] = useState([]);
  const [chartData, setChartData] = useState([]);

  const userId = localStorage.getItem("userId");

  const COLORS = ["#10b981", "#3b82f6", "#f97316", "#ef4444", "#8b5cf6"];

  const fetchChartData = (selectedFilter) => {
    let endpoint = "month";

    if (selectedFilter === "sixMonths") {
      endpoint = "six-months";
    }

    if (selectedFilter === "year") {
      endpoint = "year";
    }

    fetch(`${API_BASE_URL}/dashboard/chart/${endpoint}/${userId}`)
      .then((res) => res.json())
      .then((data) => setChartData(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetch(`${API_BASE_URL}/dashboard/summary/${userId}`)
      .then((res) => res.json())
      .then((data) => setSummary(data))
      .catch((err) => console.log(err));

    fetch(`${API_BASE_URL}/dashboard/category-expenses/${userId}`)
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));

    fetch(`${API_BASE_URL}/dashboard/recent-expenses/${userId}`)
      .then((res) => res.json())
      .then((data) => setRecentExpenses(data))
      .catch((err) => console.log(err));

    fetch(`${API_BASE_URL}/dashboard/upcoming-renewals/${userId}`)
      .then((res) => res.json())
      .then((data) => setRenewals(data))
      .catch((err) => console.log(err));

    fetchChartData(filter);
  }, [userId]);

  const totalExpensesTillNow = summary?.totalExpensesTillNow || 0;
  const currentMonthExpenses = summary?.currentMonthExpenses || 0;
  const currentMonthBudget = summary?.currentMonthBudget || 0;
  const currentMonthWasteAlertCount = summary?.currentMonthWasteAlertCount || 0;

  const budgetUsed =
    currentMonthBudget > 0
      ? Math.round((currentMonthExpenses / currentMonthBudget) * 100)
      : 0;

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="dashboard-cards">
        <div className="summary-card">
          <p>Total Expenses</p>
          <h2>₹{totalExpensesTillNow}</h2>
          <span className="red-text">All-time spending</span>
        </div>

        <div className="summary-card">
          <p>This Month Expense</p>
          <h2>₹{currentMonthExpenses}</h2>
          <span className="red-text">Current month spending</span>
        </div>

        <div className="summary-card">
          <p>This Month Budget</p>
          <h2>{budgetUsed}% used</h2>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${Math.min(budgetUsed, 100)}%` }}
            ></div>
          </div>

          <span>of ₹{currentMonthBudget}</span>
        </div>

        <div className="summary-card">
          <p>Waste Alerts</p>
          <h2 className="orange-text">{currentMonthWasteAlertCount}</h2>
          <span className="orange-text">Current month risks</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="chart-card large-card">
          <div className="card-header">
            <h3>Expense Trends</h3>

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                fetchChartData(e.target.value);
              }}
            >
              <option value="month">This Month</option>
              <option value="sixMonths">Last 6 Months</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <div className="real-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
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

          {categories.length === 0 ? (
            <p className="empty-text">No category data available.</p>
          ) : (
            <div className="pie-chart-box">
              <ResponsiveContainer width="100%" height={230}>
                <PieChart>
                  <Pie
                    data={categories}
                    dataKey="totalAmount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                  >
                    {categories.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="chart-card">
          <h3>Upcoming Renewals</h3>

          {renewals.length === 0 ? (
            <p className="empty-text">No upcoming renewals.</p>
          ) : (
            renewals.map((item) => (
              <div className="list-item" key={item.id}>
                <div className="brand-icon">
                  {item.subscriptionName?.charAt(0)}
                </div>

                <div>
                  <h4>{item.subscriptionName}</h4>
                  <p>{item.renewalDate}</p>
                </div>

                <strong>₹{item.cost}</strong>
              </div>
            ))
          )}
        </div>

        <div className="chart-card">
          <h3>Recent Transactions</h3>

          {recentExpenses.length === 0 ? (
            <p className="empty-text">No recent transactions.</p>
          ) : (
            recentExpenses.map((expense) => (
              <div className="list-item" key={expense.id}>
                <div className="brand-icon orange-bg">
                  {expense.category?.charAt(0)}
                </div>

                <div>
                  <h4>{expense.category}</h4>
                  <p>{expense.expenseDate}</p>
                </div>

                <strong className="red-text">-₹{expense.amount}</strong>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;