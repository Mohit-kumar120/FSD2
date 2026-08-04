import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <div className="container">

      <div className="card">

        <h1>403</h1>

        <h2>Access Denied</h2>

        <p>
          You do not have permission to access this page.
        </p>

        <Link to="/dashboard">
          <button>Back to Dashboard</button>
        </Link>

      </div>

    </div>
  );
}

export default Unauthorized;