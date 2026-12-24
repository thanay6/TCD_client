
const ConsultantDashboard = () => {
  return (
    <div style={{ padding: 30 }}>
      <h1>Consultant Dashboard</h1>
      <p>Welcome to your TCD Consultant Portal.</p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 20,
        marginTop: 30
      }}>
        <div>
          <h3>My Profile</h3>
          <p>Manage your consultant profile.</p>
        </div>

        <div>
          <h3>My Skills</h3>
          <p>View your registered skills.</p>
        </div>

        <div>
          <h3>My Membership</h3>
          <p>View your membership information.</p>
        </div>
      </div>
    </div>
  );
};

export default ConsultantDashboard;
