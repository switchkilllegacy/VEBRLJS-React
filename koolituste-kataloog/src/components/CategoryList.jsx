function CategoryList({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="category-list">
      {categories.map((category) => (
        <button
          key={category}
          className={
            category === selectedCategory
              ? 'category-btn active'
              : 'category-btn'
          }
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryList;
