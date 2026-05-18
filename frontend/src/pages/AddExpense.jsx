import { useState } from "react";
import API_BASE_URL from "../api";

function AddExpense() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [notes, setNotes] = useState("");

  const userId = localStorage.getItem("userId");

  const handleSubmit = async () => {
    const response = await fetch(`${API_BASE_URL}/expenses/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount,
        category,
        expenseDate,
        paymentMethod,
        notes,
        userId
      })
    });

    const data = await response.text();
    alert(data);

    setAmount("");
    setCategory("");
    setExpenseDate("");
    setPaymentMethod("");
    setNotes("");
  };

  return (
    <div>
      <h1 className="page-title">Add Expense</h1>
      <p className="page-subtitle">Fill in the details of your expense</p>

      <div className="form-layout">
        <div className="form-card">

          <div className="form-row">
            <div className="form-group">
              <label>Amount (₹)</label>
              <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Enter amount" />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select category</option>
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
              <input value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} type="date" />
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="">Select payment method</option>
                <option>UPI</option>
                <option>Cash</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description / Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Enter description"></textarea>
          </div>

          <div className="form-actions">
            <button className="primary-btn" onClick={handleSubmit}>Add Expense</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddExpense;