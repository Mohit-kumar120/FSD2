import Navbar from "./Navbar";

function Viewer() {
  return (
    <>
      <Navbar />

      <div className="container">

        <div className="card">

          <h1>Viewer Panel</h1>

          <p>Welcome Viewer!</p>

          <p>
            You can only view available content.
          </p>

          <ul>
            <li>Read Articles</li>
            <li>View Dashboard</li>
          </ul>

        </div>

      </div>
    </>
  );
}

export default Viewer;