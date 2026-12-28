
const ClientDashboard = () => {
  return (
    <div style={{ padding: 30 }}>
      <h1>Client Dashboard</h1>
      <p>Welcome to your TCD Client Portal.</p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 20,
        marginTop: 30
      }}>
        <div>
          <h3>My Subscription</h3>
          <p>View your current subscription.</p>
        </div>

        <div>
          <h3>Available Consultants</h3>
          <p>Explore available consultants.</p>
        </div>

        <div>
          <h3>My Transactions</h3>
          <p>View your payment history.</p>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
