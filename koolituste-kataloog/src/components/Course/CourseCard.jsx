import { useContext } from 'react';
import { FavoritesContext } from '../../context/FavoritesContext';

function CourseCard({ id, category, title, description, duration }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.includes(id);

  return (
    <article className="course-card">
      <span className="course-category">{category}</span>
      <h3>{title}</h3>
      <p className="course-description">{description}</p>
      <p className="course-duration">Maht: {duration}</p>
      <button
        className={isFavorite ? 'favorite-btn active' : 'favorite-btn'}
        onClick={() => toggleFavorite(id)}
        aria-pressed={isFavorite}
      >
        {isFavorite ? 'Eemalda lemmikutest' : 'Lisa lemmikuks'}
      </button>
    </article>
  );
}

export default CourseCard;
