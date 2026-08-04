import Navbar from "./Navbar";

function Admin() {
  return (
    <>
      <Navbar />

      <div className="container">

        <div className="card">

          <h1>Admin Panel</h1>

          <p>Welcome Admin!</p>

          <p>
            You have full access to the application.
          </p>

          <ul>
            <li>Manage Users</li>
            <li>View Reports</li>
            <li>Manage Roles</li>
            <li>System Settings</li>
          </ul>

        </div>

      </div>
    </>
  );
}

export default Admin;