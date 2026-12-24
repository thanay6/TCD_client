
const AdminDashboard = () => {
  return (
    <div style={{ padding: 30 }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome to the TCD Administration Panel.</p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: 20,
        marginTop: 30
      }}>
        {[
          "Total Users",
          "Total Clients",
          "Total Consultants",
          "Active Plans",
          "Subscriptions",
          "Transactions"
        ].map((item) => (
          <div key={item} style={{
            padding: 25,
            background: "#ffffff",
            borderRadius: 12,
            border: "1px solid #e2e8f0"
          }}>
            <h3>{item}</h3>
            <p>Connect API to display data</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
