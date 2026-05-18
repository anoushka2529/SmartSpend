function Budget() {
  return (
    <div>
      <h1 className="page-title">Budget</h1>
      <p className="page-subtitle">Set your monthly spending limit</p>

      <div className="form-layout">
        <div className="form-card">
          <div className="form-row">
            <div className="form-group">
              <label>Monthly Budget Limit (₹)</label>
              <input type="number" placeholder="Enter monthly budget" />
            </div>

            <div className="form-group">
              <label>Month</label>
              <select>
                <option>Select month</option>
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
            <input type="number" placeholder="2026" />
          </div>

          <div className="form-actions">
            <button className="primary-btn">Save Budget</button>
          </div>
        </div>

        <div className="tip-card">
          <h3>Budget Summary</h3>
          <p>Monthly Limit</p>
          <h2>₹18,000</h2>

          <p>Spent</p>
          <h2 className="red-text">₹450</h2>

          <p>Remaining</p>
          <h2 className="green-text">₹17,550</h2>
        </div>
      </div>
    </div>
  );
}

export default Budget;