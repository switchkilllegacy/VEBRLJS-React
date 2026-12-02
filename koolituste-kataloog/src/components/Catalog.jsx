import { useState, useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import CourseFilters from './CourseFilters';
import CategoryList from './CategoryList';
import CourseList from './Course/CourseList';

function Catalog({ categories, courses }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Kõik');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const { favorites } = useContext(FavoritesContext);

  const visibleCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory =
      selectedCategory === 'Kõik' || course.category === selectedCategory;
    const matchesFavorite = !showOnlyFavorites || favorites.includes(course.id);

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  return (
    <>
      <CourseFilters
        search={search}
        onSearchChange={setSearch}
        showOnlyFavorites={showOnlyFavorites}
        onShowOnlyFavoritesChange={setShowOnlyFavorites}
      />
      <CategoryList
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <CourseList
        courses={visibleCourses}
        emptyMessage="Sobivaid koolitusi ei leitud."
      />
    </>
  );
}

export default Catalog;
