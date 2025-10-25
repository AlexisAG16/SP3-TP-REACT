import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import { useTheme } from './context/ThemeContext';

function App() {
  const { isDarkMode } = useTheme();

  const baseClasses = `min-h-screen transition-colors duration-300`;
  
  const themeClasses = isDarkMode 
    ? 'bg-gray-900 text-gray-100'
    : 'bg-gray-100 text-gray-900';

  return (
    <div className={`${baseClasses} ${themeClasses}`}>
      <Header />
      <main>
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;