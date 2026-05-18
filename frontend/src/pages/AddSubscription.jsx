import { useState } from "react";
import API_BASE_URL from "../api";

function AddSubscription() {
  const [subscriptionName, setSubscriptionName] = useState("");
  const [cost, setCost] = useState("");
  const [billingCycle, setBillingCycle] = useState("");
  const [renewalDate, setRenewalDate] = useState("");
  const [category, setCategory] = useState("");

  const userId = localStorage.getItem("userId");

  const handleSubmit = async () => {
    const response = await fetch(`${API_BASE_URL}/subscriptions/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        subscriptionName,
        cost,
        billingCycle,
        renewalDate,
        category,
        userId
      })
    });

    const data = await response.text();
    alert(data);

    setSubscriptionName("");
    setCost("");
    setBillingCycle("");
    setRenewalDate("");
    setCategory("");
  };

  return (
    <div>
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
            <button className="primary-btn" onClick={handleSubmit}>Add Subscription</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddSubscription;