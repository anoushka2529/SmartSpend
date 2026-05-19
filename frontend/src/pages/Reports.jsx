import { useEffect, useState } from "react";
import API_BASE_URL from "../api";

function Reports() {

  const [report, setReport] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`${API_BASE_URL}/reports/monthly/${userId}`)
      .then((res) => res.json())
      .then((data) => setReport(data))
      .catch((err) => console.log(err));
  }, [userId]);

  const downloadFile = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div>
      <h1 className="page-title">Reports</h1>
      <p className="page-subtitle">
        View monthly insights and export your financial data.
      </p>

      <div className="reports-hero">
        <div>
          <h2>Monthly Financial Report</h2>
          <p>
            Understand your spending trends, subscription costs,
            category insights and budget usage in one place.
          </p>
        </div>

        <div className="reports-icon">📄</div>
      </div>

      <div className="dashboard-cards">

        <div className="summary-card">
          <p>Total Expenses</p>
          <h2>₹{report?.totalExpenses || 0}</h2>
          <span className="red-text">Monthly spending</span>
        </div>

        <div className="summary-card">
          <p>Subscriptions</p>
          <h2>₹{report?.totalSubscriptions || 0}</h2>
          <span className="green-text">Recurring cost</span>
        </div>

        <div className="summary-card">
          <p>Top Category</p>
          <h2>{report?.topCategory || "None"}</h2>
          <span>Highest category spend</span>
        </div>

        <div className="summary-card">
          <p>Remaining Budget</p>
          <h2>₹{report?.remainingBudget || 0}</h2>
          <span className="green-text">Available this month</span>
        </div>

      </div>

      <div className="reports-grid">

        <div className="report-card">
          <h3>Category Insights</h3>

          {report?.categoryInsights?.length === 0 ? (
            <p className="empty-text">No category insights available.</p>
          ) : (
            report?.categoryInsights?.map((item, index) => (
              <div className="insight-row" key={index}>
                <div>
                  <strong>{item.category}</strong>
                  <p>{item.percentage}% of total expenses</p>
                </div>

                <span>₹{item.amount}</span>
              </div>
            ))
          )}
        </div>

        <div className="report-card">
          <h3>Export Reports</h3>

          <button
            className="export-btn"
            onClick={() =>
              downloadFile(`${API_BASE_URL}/reports/export/expenses/csv/${userId}`)
            }
          >
            Export Expenses CSV
          </button>

          <button
            className="export-btn"
            onClick={() =>
              downloadFile(`${API_BASE_URL}/reports/export/subscriptions/csv/${userId}`)
            }
          >
            Export Subscriptions CSV
          </button>

          <button
  className="export-btn pdf-btn"
  onClick={() =>
    downloadFile(`${API_BASE_URL}/reports/export/pdf/${userId}`)
  }
>
  Download Monthly PDF
</button>
        </div>

      </div>
    </div>
  );
}

export default Reports;