import { createSelector } from "@reduxjs/toolkit";

const selectPosts = (state) => state.posts.posts;

export const selectTotalPosts = createSelector(
  [selectPosts],
  (posts) => posts.length
);

export const selectReactPosts = createSelector(
  [selectPosts],
  (posts) =>
    posts.filter((post) => post.category === "React")
);