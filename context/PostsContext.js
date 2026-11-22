import React, { createContext, useContext, useState, useCallback } from 'react';

// Guarda a lista vinda da API para que a tela de Cadastro consiga
// atualizar a listagem da tela da API depois do POST.
const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);

  const addPost = useCallback((post) => setPosts((prev) => [post, ...prev]), []);
  const removePost = useCallback(
    (id) => setPosts((prev) => prev.filter((p) => p.id !== id)),
    []
  );
  const updatePost = useCallback(
    (post) => setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p))),
    []
  );

  return (
    <PostsContext.Provider value={{ posts, setPosts, addPost, removePost, updatePost }}>
      {children}
    </PostsContext.Provider>
  );
}

export const usePosts = () => useContext(PostsContext);
