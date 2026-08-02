import React, { useState } from "react";

import AddPost from "./components/AddPost";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import PostList from "./components/PostList";

function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="container">
      <h1>Redux Toolkit Experiments</h1>

      {/* Add New Post */}
      <AddPost />

      {/* Search Bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Statistics */}
      <Stats />

      {/* Display Posts */}
      <PostList search={search} />
    </div>
  );
}

export default App;