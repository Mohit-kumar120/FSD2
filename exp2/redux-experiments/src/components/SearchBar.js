import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <div className="box">
      <h2>Search Posts</h2>

      <input
        type="text"
        placeholder="Search by Title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;