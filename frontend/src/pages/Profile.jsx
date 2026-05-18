function Profile() {
  const fullName = localStorage.getItem("fullName");
const email = localStorage.getItem("email");
  return (
    <div>
      <h1 className="page-title">My Profile</h1>
      <p className="page-subtitle">Manage your personal information</p>

      <div className="profile-page-grid">
        <div className="profile-card">
          <div className="profile-photo">
  {fullName?.charAt(0)}
</div>
          <h2>{fullName}</h2>
<p>{email}</p>
          <span>Member since May 2026</span>

          <button className="primary-btn full-btn">Edit Profile</button>
        </div>

        <div className="info-card">
          <h3>Account Information</h3>

          <div className="info-row">
            <strong>{fullName}</strong>
<strong>{email}</strong>
          </div>

          <div className="info-row">
            <span>Email</span>
            <strong>{email}</strong>
          </div>

          <div className="info-row">
            <span>Phone</span>
            <strong>9999999999</strong>
          </div>

          <div className="info-row">
            <span>Currency</span>
            <strong>INR (₹)</strong>
          </div>
        </div>

        <div className="info-card security-card">
          <h3>Security</h3>
          <div className="info-row">
            <span>Change Password</span>
            <strong>›</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;