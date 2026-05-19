import { useEffect, useState } from "react";
import API_BASE_URL from "../api";
import Toast from "../components/Toast";

function AddExpense() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [notes, setNotes] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const userId = localStorage.getItem("userId");

  const fetchExpenses = () => {
    fetch(`${API_BASE_URL}/expenses/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchExpenses();
  }, []);
  
  const showToast = (message, type = "success") => {
  setToast({ message, type });

  setTimeout(() => {
    setToast({ message: "", type: "" });
  }, 3000);
};
  const clearForm = () => {
    setAmount("");
    setCategory("");
    setExpenseDate("");
    setPaymentMethod("");
    setNotes("");
    setEditingId(null);
  };

  const handleSubmit = async () => {
    if (!amount || !category || !expenseDate || !paymentMethod) {
  showToast("Please fill all required expense fields", "error");
  return;
}
    const url = editingId
      ? `${API_BASE_URL}/expenses/update/${editingId}`
      : `${API_BASE_URL}/expenses/add`;

    const method = editingId ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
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
   showToast(data, "success");

    clearForm();
    fetchExpenses();
  };

  const handleEdit = (expense) => {
    setEditingId(expense.id);
    setAmount(expense.amount);
    setCategory(expense.category);
    setExpenseDate(expense.expenseDate);
    setPaymentMethod(expense.paymentMethod);
    setNotes(expense.notes);
  };
  const handleDelete = async (expenseId) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this expense?");

  if (!confirmDelete) return;

  const response = await fetch(`${API_BASE_URL}/expenses/delete/${expenseId}`, {
    method: "DELETE"
  });

  const data = await response.text();
  alert(data);

  fetchExpenses();
};

  return (
    <div>
      <h1 className="page-title">Add Expense</h1>
      <p className="page-subtitle">Fill in the details of your expense</p>
      <Toast message={toast.message} type={toast.type} />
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
            <button className="secondary-btn" onClick={clearForm}>Clear</button>
            <button className="primary-btn" onClick={handleSubmit}>
              {editingId ? "Update Expense" : "Add Expense"}
            </button>
          </div>
        </div>
      </div>

      <div className="table-card">
        <h3>Your Expenses</h3>

        {expenses.length === 0 ? (
          <p className="empty-text">No expenses added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.category}</td>
                  <td>₹{expense.amount}</td>
                  <td>{expense.expenseDate}</td>
                  <td>{expense.paymentMethod}</td>
                  <td>
  <button
    className="edit-btn"
    onClick={() => handleEdit(expense)}
  >
    Edit
  </button>

  <button
    className="delete-btn"
    onClick={() => handleDelete(expense.id)}
  >
    Delete
  </button>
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

export default AddExpense;