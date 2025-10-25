const CategoryFilter = ({ selectedCategory, onCategoryChange, categories }) => {
  return (
    <div className="mb-6 p-4 rounded-lg shadow-md bg-white dark:bg-gray-800">
      <label 
        htmlFor="category-filter" 
        className="block text-lg font-medium mb-2 text-gray-700 dark:text-gray-200"
      >
        Filtrar por Categoría:
      </label>
      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md 
                   bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 
                   focus:ring-blue-500 focus:border-blue-500 transition-colors"
      >
        <option value="Todos">Todas las Categorías</option>
        
        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
