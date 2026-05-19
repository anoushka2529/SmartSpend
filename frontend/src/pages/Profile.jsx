function Profile() {

  const fullName = localStorage.getItem("fullName");
  const email = localStorage.getItem("email");
  const phone = localStorage.getItem("phone") || "Not Available";

  return (
    <div>

      <h1 className="page-title">My Profile</h1>

      <p className="page-subtitle">
        Manage your personal information
      </p>

      <div className="profile-page-grid">

        <div className="profile-card">

          <div className="profile-photo">
            {fullName?.charAt(0)}
          </div>

          <h2>{fullName}</h2>

          <p>{email}</p>

        </div>


        <div className="info-card">

          <h3>Account Information</h3>

          <div className="info-row">
            <span>Full Name</span>
            <strong>{fullName}</strong>
          </div>

          <div className="info-row">
            <span>Email</span>
            <strong>{email}</strong>
          </div>

          <div className="info-row">
            <span>Phone</span>
            <strong>{phone}</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;