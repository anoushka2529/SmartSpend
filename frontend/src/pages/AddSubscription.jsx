import { useEffect, useState } from "react";
import API_BASE_URL from "../api";
import Toast from "../components/Toast";

function AddSubscription() {
  const [subscriptionName, setSubscriptionName] = useState("");
  const [cost, setCost] = useState("");
  const [billingCycle, setBillingCycle] = useState("");
  const [renewalDate, setRenewalDate] = useState("");
  const [category, setCategory] = useState("");
  const [subscriptions, setSubscriptions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });

  const userId = localStorage.getItem("userId");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  const fetchSubscriptions = () => {
    fetch(`${API_BASE_URL}/subscriptions/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setSubscriptions(data))
      .catch(() => showToast("Unable to fetch subscriptions", "error"));
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const clearForm = () => {
    setSubscriptionName("");
    setCost("");
    setBillingCycle("");
    setRenewalDate("");
    setCategory("");
    setEditingId(null);
  };

  const handleSubmit = async () => {
    if (!subscriptionName || !cost || !billingCycle || !renewalDate || !category) {
      showToast("Please fill all subscription fields", "error");
      return;
    }

    const url = editingId
      ? `${API_BASE_URL}/subscriptions/update/${editingId}`
      : `${API_BASE_URL}/subscriptions/add`;

    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscriptionName,
          cost: Number(cost),
          billingCycle,
          renewalDate,
          category,
          userId: Number(userId)
        })
      });

      const data = await response.text();
      showToast(data, response.ok ? "success" : "error");

      clearForm();
      fetchSubscriptions();
    } catch {
      showToast("Subscription action failed", "error");
    }
  };

  const handleEdit = (subscription) => {
    setEditingId(subscription.id);
    setSubscriptionName(subscription.subscriptionName);
    setCost(subscription.cost);
    setBillingCycle(subscription.billingCycle);
    setRenewalDate(subscription.renewalDate);
    setCategory(subscription.category);
  };

  const handleDelete = async (subscriptionId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this subscription?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions/delete/${subscriptionId}`, {
        method: "DELETE"
      });

      const data = await response.text();
      showToast(data, response.ok ? "success" : "error");
      fetchSubscriptions();
    } catch {
      showToast("Unable to delete subscription", "error");
    }
  };

  return (
    <div>
      <Toast message={toast.message} type={toast.type} />

      <h1 className="page-title">Add Subscription</h1>
      <p className="page-subtitle">Track recurring payments and renewal dates</p>

      <div className="form-layout">
        <div className="form-card">
          <div className="form-row">
            <div className="form-group">
              <label>Subscription Name</label>
              <input value={subscriptionName} onChange={(e) => setSubscriptionName(e.target.value)} type="text" placeholder="Netflix, Spotify, Prime..." />
            </div>

            <div className="form-group">
              <label>Cost (₹)</label>
              <input value={cost} onChange={(e) => setCost(e.target.value)} type="number" placeholder="Enter cost" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Billing Cycle</label>
              <select value={billingCycle} onChange={(e) => setBillingCycle(e.target.value)}>
                <option value="">Select billing cycle</option>
                <option>Monthly</option>
                <option>Yearly</option>
                <option>Weekly</option>
              </select>
            </div>

            <div className="form-group">
              <label>Renewal Date</label>
              <input value={renewalDate} onChange={(e) => setRenewalDate(e.target.value)} type="date" />
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Select category</option>
              <option>Entertainment</option>
              <option>Music</option>
              <option>Productivity</option>
              <option>Education</option>
              <option>Work</option>
            </select>
          </div>

          <div className="form-actions">
            <button className="secondary-btn" onClick={clearForm}>Clear</button>
            <button className="primary-btn" onClick={handleSubmit}>
              {editingId ? "Update Subscription" : "Add Subscription"}
            </button>
          </div>
        </div>
      </div>

      <div className="table-card">
        <h3>Your Subscriptions</h3>

        {subscriptions.length === 0 ? (
          <p className="empty-text">No subscriptions added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Cost</th>
                <th>Cycle</th>
                <th>Renewal</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {subscriptions.map((subscription) => (
                <tr key={subscription.id}>
                  <td>{subscription.subscriptionName}</td>
                  <td>₹{subscription.cost}</td>
                  <td>{subscription.billingCycle}</td>
                  <td>{subscription.renewalDate}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(subscription)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(subscription.id)}>Delete</button>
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

export default AddSubscription;