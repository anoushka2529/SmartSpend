import { useEffect, useState } from "react";
import API_BASE_URL from "../api";
import Toast from "../components/Toast";

function Budget() {
  const [monthlyLimit, setMonthlyLimit] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [budgets, setBudgets] = useState([]);
  const [editingBudget, setEditingBudget] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });

  const userId = localStorage.getItem("userId");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  const fetchBudgets = () => {
    fetch(`${API_BASE_URL}/budgets/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setBudgets(data))
      .catch(() => showToast("Unable to fetch budgets", "error"));
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const clearForm = () => {
    setMonthlyLimit("");
    setMonth("");
    setYear("");
    setEditingBudget(false);
  };

  const handleSubmit = async () => {
    if (!monthlyLimit || !month || !year) {
      showToast("Please fill all budget fields", "error");
      return;
    }

    if (Number(monthlyLimit) <= 0) {
      showToast("Monthly budget must be greater than 0", "error");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/budgets/set`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          monthlyLimit: Number(monthlyLimit),
          month,
          year: Number(year),
          userId: Number(userId)
        })
      });

      const data = await response.text();
      showToast(data, response.ok ? "success" : "error");

      clearForm();
      fetchBudgets();
    } catch {
      showToast("Budget action failed", "error");
    }
  };

  const handleEdit = (budget) => {
    setMonthlyLimit(budget.monthlyLimit);
    setMonth(budget.month);
    setYear(budget.year);
    setEditingBudget(true);
  };

  const handleDelete = async (budgetId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this budget?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/budgets/delete/${budgetId}`, {
        method: "DELETE"
      });

      const data = await response.text();
      showToast(data, response.ok ? "success" : "error");
      fetchBudgets();
    } catch {
      showToast("Unable to delete budget", "error");
    }
  };

  return (
    <div>
      <Toast message={toast.message} type={toast.type} />

      <h1 className="page-title">Budget</h1>
      <p className="page-subtitle">Set or update your monthly spending limit</p>

      <div className="form-layout">
        <div className="form-card">
          <div className="form-row">
            <div className="form-group">
              <label>Monthly Budget Limit (₹)</label>
              <input
                type="number"
                placeholder="Enter monthly budget"
                value={monthlyLimit}
                onChange={(e) => setMonthlyLimit(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Month</label>
              <select value={month} onChange={(e) => setMonth(e.target.value)}>
                <option value="">Select month</option>
                <option>January</option>
                <option>February</option>
                <option>March</option>
                <option>April</option>
                <option>May</option>
                <option>June</option>
                <option>July</option>
                <option>August</option>
                <option>September</option>
                <option>October</option>
                <option>November</option>
                <option>December</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Year</label>
            <input
              type="number"
              placeholder="2026"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button className="secondary-btn" onClick={clearForm}>Clear</button>
            <button className="primary-btn" onClick={handleSubmit}>
              {editingBudget ? "Update Budget" : "Save Budget"}
            </button>
          </div>
        </div>

        <div className="tip-card">
          <h3>Budget Tip</h3>
          <p>
            Keep your monthly budget realistic and review it every month based on actual spending patterns.
          </p>
        </div>
      </div>

      <div className="table-card">
        <h3>Your Budgets</h3>

        {budgets.length === 0 ? (
          <p className="empty-text">No budgets added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Year</th>
                <th>Limit</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {budgets.map((budget) => (
                <tr key={budget.id}>
                  <td>{budget.month}</td>
                  <td>{budget.year}</td>
                  <td>₹{budget.monthlyLimit}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(budget)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(budget.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Budget;