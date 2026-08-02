import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../features/posts/postSlice";

function AddPost() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = () => {
    if (title.trim() === "" || category.trim() === "") {
      alert("Please enter Title and Category");
      return;
    }

    dispatch(
      addPost({
        id: Date.now(),
        title,
        category,
      })
    );

    setTitle("");
    setCategory("");
  };

  return (
    <div className="box">
      <h2>Add Post</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddPost;