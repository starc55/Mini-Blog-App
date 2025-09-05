import React, { useState } from "react";
import PostList from "../components/PostList";
import AddPostForm from "../components/AddPostForm";
import "../App.css";

export default function Home() {
  const [localPosts, setLocalPosts] = useState([]);

  const handleAddPost = (post) => {
    setLocalPosts([post, ...localPosts]);
  };

  return (
    <div className="home-page">
      <AddPostForm onAdd={handleAddPost} />
      {localPosts.map((p) => (
        <div key={p.id} className="local-post">
          <h2>{p.title}</h2>
          <p>{p.body}</p>
        </div>
      ))}
      <PostList />
    </div>
  );
}
