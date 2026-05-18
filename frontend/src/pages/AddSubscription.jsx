function AddSubscription() {
  return (
    <div>

      <h1 className="page-title">Add Subscription</h1>
      <p className="page-subtitle">Track recurring payments and renewal dates</p>

      <div className="form-layout">

        <div className="form-card">

          <div className="form-row">
            <div className="form-group">
              <label>Subscription Name</label>
              <input type="text" placeholder="Netflix, Spotify, Prime..." />
            </div>

            <div className="form-group">
              <label>Cost (₹)</label>
              <input type="number" placeholder="Enter cost" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Billing Cycle</label>
              <select>
                <option>Select billing cycle</option>
                <option>Monthly</option>
                <option>Yearly</option>
                <option>Weekly</option>
              </select>
            </div>

            <div className="form-group">
              <label>Renewal Date</label>
              <input type="date" />
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select>
              <option>Select category</option>
              <option>Entertainment</option>
              <option>Music</option>
              <option>Productivity</option>
              <option>Education</option>
              <option>Work</option>
            </select>
          </div>

          <div className="form-actions">
            <button className="primary-btn">Add Subscription</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AddSubscription;