import ProductList from './ProductList';
import Cart from './Cart';

const Home = () => {
  return (
    <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <ProductList />
      </div>
      
      <aside className="lg:col-span-1">
        <div className="sticky top-20">
          <Cart />
        </div>
      </aside>
    </div>
  );
};

export default Home;