import React from "react";
import { Link } from "react-router-dom";
import "../App.css"

export default function PostItem({ post }) {
  return (
    <div className="post-card">
      <h2>{post.title}</h2>
      <p>{post.body.substring(0, 70)}...</p>

      <Link to={`/post/${post.id}`} className="read-more">
        Read More →
      </Link>
    </div>
  );
}
