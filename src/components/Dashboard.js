import Navbar from "./Navbar";
import { getUsername, getRole } from "../utils/auth";

function Dashboard() {

  const username = getUsername();
  const role = getRole();

  return (

    <>
      <Navbar />

      <div className="container">

        <div className="card">

          <h1>Dashboard</h1>

          <h2>Welcome, {username}</h2>

          <h3>Your Role : {role}</h3>

          <hr />

          <p>
            This application demonstrates
            JWT Authentication and
            Role-Based Access Control (RBAC)
            using React.
          </p>

          <h3>Your Permissions</h3>

          <ul>

            <li>Dashboard Access ✔</li>

            <li>
              Viewer Page ✔
            </li>

            {(role === "Editor" || role === "Admin") && (
              <li>
                Editor Page ✔
              </li>
            )}

            {role === "Admin" && (
              <li>
                Admin Page ✔
              </li>
            )}

          </ul>

        </div>

      </div>

    </>
  );
}

export default Dashboard;