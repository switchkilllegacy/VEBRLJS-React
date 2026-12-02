import { useState } from 'react';
import { FavoritesContext } from './FavoritesContext';

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(courseId) {
    if (favorites.includes(courseId)) {
      setFavorites(favorites.filter((id) => id !== courseId));
    } else {
      setFavorites([...favorites, courseId]);
    }
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;
