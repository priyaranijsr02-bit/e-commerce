import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { GlobalProvider, useGlobal } from './assets/components/GlobalState';
import ProductList from './assets/components/ProductList';
import Cart from './assets/components/Cart';
import Favourites from './assets/components/Favourites';
import Billing from './assets/components/Billing';
import ModeToggle from './assets/components/ModeToggle';
import SearchBar from './assets/components/SearchBar';

function Layout() {
  const { state } = useGlobal();
  return (
    <div className={state.mode === 'dark' ? 'dark-mode' : 'light-mode'} style={{ minHeight: '100vh', padding: 24 }}>
      <div style={{ marginBottom: 16 }}>
        <SearchBar />
      </div>
      <nav style={{ marginBottom: 24 }}>
        <Link to="/" style={{ marginRight: 16 }}>Home</Link>
        <Link to="/cart" style={{ marginRight: 16 }}>Cart ({state.cart.length})</Link>
        <Link to="/favourites" style={{ marginRight: 16 }}>Favourites ({state.favourites.length})</Link>
        <ModeToggle />
      </nav>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/billing" element={<Billing />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <GlobalProvider>
      <Router>
        <Layout />
      </Router>
    </GlobalProvider>
  );
}

export default App;
