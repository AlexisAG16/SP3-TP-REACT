import { useCart } from '../context/CartContext';
import ThemeButton from './ThemeButton';

const Header = () => {
  const { cartCount } = useCart();
  
  return (
    <header className="sticky top-0 p-4 shadow-md z-10 
                       bg-white dark:bg-gray-800 
                       text-gray-900 dark:text-white 
                       flex justify-between items-center">
      <h1 className="text-2xl font-bold">🛒 Mi Tienda React</h1>
      <div className="flex items-center space-x-4">
        <span className="text-lg font-medium">
          Productos en Carrito: <span className="text-blue-500 dark:text-blue-400">{cartCount}</span>
        </span>
        <ThemeButton />
      </div>
    </header>
  );
};

export default Header;