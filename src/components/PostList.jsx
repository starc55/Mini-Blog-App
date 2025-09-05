import React, { useEffect, useState } from "react";
import PostItem from "./PostItem";
import "../App.css";

export default function PostList() {
  const [posts, setPost] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, []);

  return (
    <div className="post-list">
      <h1>Latest Posts</h1>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}
