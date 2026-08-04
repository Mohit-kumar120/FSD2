import Navbar from "./Navbar";

function Editor() {
  return (
    <>
      <Navbar />

      <div className="container">

        <div className="card">

          <h1>Editor Panel</h1>

          <p>Welcome Editor!</p>

          <p>
            You can create and edit content.
          </p>

          <ul>
            <li>Create Articles</li>
            <li>Edit Posts</li>
            <li>Manage Comments</li>
          </ul>

        </div>

      </div>
    </>
  );
}

export default Editor;