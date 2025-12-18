import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Manager Dashboard</h1>
        <p>Only managers can see this page.</p>
      </div>
    </>
  );
}

export default Dashboard;
