function CategoryList() {
  const categories = ['Kõik', 'Programmeerimine', 'Andmeanalüüs', 'Disain'];

  return (
    <div className="category-list">
      {categories.map((category, index) => (
        <button key={index} className="category-btn">
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryList;
