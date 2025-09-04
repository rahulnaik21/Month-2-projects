import { useContext, useState } from "react";
import { BlogContext } from "../context/BlogContext";
import React from "react";
function Blog() {
  const { posts, addPost } = useContext(BlogContext);
  const [newPost, setNewPost] = useState("");

  return (
    <div className='blog-card'>
      <h2>Blog Posts</h2>
      <input
        type="text"
        placeholder="Write a post..."
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
      />
      <button onClick={() => { addPost(newPost); setNewPost(""); }}>
        Add Post
      </button>

      <ul>
        {posts.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
export default Blog;
