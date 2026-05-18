function AddExpense() {
  return (
    <div>

      <h1 className="page-title">Add Expense</h1>
      <p className="page-subtitle">Fill in the details of your expense</p>

      <div className="form-layout">

        <div className="form-card">

          <div className="form-row">
            <div className="form-group">
              <label>Amount (₹)</label>
              <input type="number" placeholder="Enter amount" />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select>
                <option>Select category</option>
                <option>Food</option>
                <option>Shopping</option>
                <option>Transport</option>
                <option>Entertainment</option>
                <option>Bills</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" />
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <select>
                <option>Select payment method</option>
                <option>UPI</option>
                <option>Cash</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description / Notes</label>
            <textarea placeholder="Enter description"></textarea>
          </div>

          <div className="form-actions">
            <button className="primary-btn">Add Expense</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AddExpense;