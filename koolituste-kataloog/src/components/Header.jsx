import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import Navigation from './Navigation';

function Header() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <header className="site-header">
      <div className="container header-content">
        <span className="logo">Õpikeskus</span>
        <div className="header-right">
          <Navigation />
          <span className="favorites-count">Lemmikuid: {favorites.length}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
