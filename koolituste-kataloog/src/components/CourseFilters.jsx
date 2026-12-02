function CourseFilters({
  search,
  onSearchChange,
  showOnlyFavorites,
  onShowOnlyFavoritesChange,
}) {
  return (
    <div className="course-filters">
      <input
        type="search"
        className="search-input"
        placeholder="Otsi koolitust nime järgi"
        aria-label="Otsi koolitust nime järgi"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <label className="favorites-toggle">
        <input
          type="checkbox"
          checked={showOnlyFavorites}
          onChange={(event) => onShowOnlyFavoritesChange(event.target.checked)}
        />
        Ainult lemmikud
      </label>
    </div>
  );
}

export default CourseFilters;
