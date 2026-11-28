import React, { createContext, useContext, useState, useCallback } from 'react';

// Estado compartilhado entre as telas:
// - posts: lista que vem da API (GET)
// - createdPosts: itens cadastrados no app (POST), mostrados na Home e na tela da API
// Ficam separados para o GET não apagar o que foi cadastrado.
const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [createdPosts, setCreatedPosts] = useState([]);

  const addPost = useCallback((post) => setCreatedPosts((prev) => [post, ...prev]), []);

  const removePost = useCallback((id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setCreatedPosts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <PostsContext.Provider value={{ posts, setPosts, createdPosts, addPost, removePost }}>
      {children}
    </PostsContext.Provider>
  );
}

export const usePosts = () => useContext(PostsContext);
