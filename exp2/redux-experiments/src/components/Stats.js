import React from "react";
import { useSelector } from "react-redux";
import {
  selectTotalPosts,
  selectReactPosts,
} from "../features/posts/selectors";

function Stats() {
  const totalPosts = useSelector(selectTotalPosts);
  const reactPosts = useSelector(selectReactPosts);

  return (
    <div className="box">
      <h2>Statistics</h2>

      <h3>Total Posts : {totalPosts}</h3>

      <h3>React Posts : {reactPosts.length}</h3>
    </div>
  );
}

export default Stats;