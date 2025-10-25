import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import productos from '../data/productos.json'; 

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="p-4 border rounded-lg shadow-lg 
                    bg-white dark:bg-gray-700 
                    border-gray-200 dark:border-gray-600 flex flex-col h-full">
      
      {product.imagen && (
        <img 
          src={product.imagen} 
          alt={product.name} 
          className="w-full h-40 object-contain mb-4 rounded-md" 
        />
      )}

      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{product.name}</h3>

      <p className="text-lg font-bold text-green-600 dark:text-green-400 mb-3 mt-auto">
        ${(product.price ?? 0).toFixed(2)}
      </p>
      
      <button 
        onClick={() => addToCart(product)}
        className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Agregar al Carrito
      </button>
    </div>
  );
};

const ProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const allCategories = productos.map(p => p.category);
  const categories = ['Todos', ...new Set(allCategories)].sort();
  
  const filteredProducts = productos.filter(product => {
    return selectedCategory === 'Todos' || product.category === selectedCategory;
  });

  return (
    <section>
      <div className="mb-6 flex flex-wrap gap-2">
        <h2 className="text-2xl font-bold mr-4 w-full sm:w-auto">Catálogo</h2>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 border rounded-md shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
