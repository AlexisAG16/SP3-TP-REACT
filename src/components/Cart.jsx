import { useCart } from '../context/CartContext';
import { TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  
  return (
    <div className="flex justify-between items-start p-4 border-b last:border-b-0 
                    border-gray-200 dark:border-gray-600">
      
      {item.imagen && (
        <img 
          src={item.imagen} 
          alt={item.name} 
          className="w-16 h-16 object-cover rounded-md mr-4" 
        />
      )}
      
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
        
        <p className="text-sm text-gray-600 dark:text-gray-300">Precio: ${(item.price ?? 0).toFixed(2)}</p>
        <p className="text-sm font-bold text-blue-600 dark:text-blue-400">Subtotal: ${(item.price * item.cantidad).toFixed(2)}</p>
      </div>

      <div className="flex items-center space-x-3 ml-4">
        {/* Controles de Cantidad */}
        <button 
          onClick={() => updateQuantity(item.id, item.cantidad - 1)}
          disabled={item.cantidad <= 1}
          className="p-1 rounded bg-red-100 text-red-600 disabled:opacity-50 hover:bg-red-200 dark:bg-red-900 dark:text-red-400 dark:hover:bg-red-800"
          aria-label="Disminuir cantidad"
        >
          <MinusIcon className="h-4 w-4" />
        </button>
        <span className="font-medium text-gray-900 dark:text-white w-4 text-center">{item.cantidad}</span>
        <button 
          onClick={() => updateQuantity(item.id, item.cantidad + 1)}
          className="p-1 rounded bg-green-100 text-green-600 hover:bg-green-200 dark:bg-green-900 dark:text-green-400 dark:hover:bg-green-800"
          aria-label="Aumentar cantidad"
        >
          <PlusIcon className="h-4 w-4" />
        </button>
        
        {/* Botón de Eliminar */}
        <button 
          onClick={() => removeFromCart(item.id)}
          className="p-1 rounded bg-red-500 text-white hover:bg-red-600 ml-4"
          aria-label="Eliminar del carrito"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

const Cart = () => {
  const { cart, total } = useCart();
  
  return (
    <section className="p-6">
      <h2 className="text-3xl font-bold mb-6 border-b pb-2">Mi Carrito de Compras</h2>
      
      {cart.length === 0 ? (
        <p className="text-lg">El carrito está vacío. ¡Agrega algunos productos! 🛍️</p>
      ) : (
        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg shadow-xl divide-y">
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
          
          {/* Total del Carrito */}
          <div className="p-4 flex justify-between items-center bg-gray-200 dark:bg-gray-800 rounded-b-lg">
            <span className="text-xl font-bold text-gray-900 dark:text-white">Total:</span>
            <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">${total}</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;