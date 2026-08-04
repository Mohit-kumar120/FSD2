import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deletePost } from "../features/posts/postSlice";

const PostList = React.memo(({ search }) => {
  const dispatch = useDispatch();

  // Get posts from Redux store
  const posts = useSelector((state) => state.posts.posts);

  // Filter posts based on search
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="box">
      <h2>Posts</h2>

      {filteredPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        filteredPosts.map((post) => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>

            <p>
              <strong>Category:</strong> {post.category}
            </p>

            <button onClick={() => dispatch(deletePost(post.id))}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
});

export default PostList;