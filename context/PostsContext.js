import React, { createContext, useContext, useState, useCallback } from 'react';

// Estado compartilhado entre as telas. As três listas aparecem na tela da API:
// - clients: clientes que vêm da API (GET /users)
// - createdPosts: itens cadastrados no app (POST), mostrados também na Home
// - orders: compras feitas no app (POST)
// Ficam separadas para o GET não apagar o que foi cadastrado ou comprado.
const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [clients, setClients] = useState([]);
  const [createdPosts, setCreatedPosts] = useState([]);
  const [orders, setOrders] = useState([]);

  const addPost = useCallback((post) => setCreatedPosts((prev) => [post, ...prev]), []);
  const addOrder = useCallback((order) => setOrders((prev) => [order, ...prev]), []);

  const removeRecord = useCallback((id) => {
    const keep = (item) => item.id !== id;
    setClients((prev) => prev.filter(keep));
    setCreatedPosts((prev) => prev.filter(keep));
    setOrders((prev) => prev.filter(keep));
  }, []);

  return (
    <PostsContext.Provider
      value={{ clients, setClients, createdPosts, addPost, orders, addOrder, removeRecord }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export const usePosts = () => useContext(PostsContext);
