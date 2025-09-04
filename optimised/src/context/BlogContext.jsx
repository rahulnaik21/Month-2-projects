
import React, { createContext, useState } from "react";

export const BlogContext = createContext();

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(["My first blog post"]);

  const addPost = (post) => {
    if (post.trim() !== "") {
      setPosts([...posts, post]);
    }
  };

  return (
    <BlogContext.Provider value={{ posts, addPost }}>
      {children}
    </BlogContext.Provider>
  );
}
