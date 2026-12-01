import React, { createContext, useState, useContext } from 'react';

// Context = tempat menyimpan data yang bisa dipakai di banyak halaman
const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  // daftar id kopi yang difavoritkan
  const [favoriteIds, setFavoriteIds] = useState([]);

  // kalau sudah favorit -> dihapus, kalau belum -> ditambah
  const toggleFavorite = (id) => {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((item) => item !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  };

  const isFavorite = (id) => favoriteIds.includes(id);

  return (
    <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}