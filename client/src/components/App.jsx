import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Home       from './pages/Home';
import Submit     from './pages/Submit';
import QuickSwaps from './pages/QuickSwaps';

export default function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="logo">🍜 Recipe Remix</Link>
        <div className="nav-links">
          <NavLink to="/"            end>Find Recipes</NavLink>
          <NavLink to="/submit"          >Submit Yours</NavLink>
          <NavLink to="/quick-swaps"     >Quick Swaps</NavLink>
        </div>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/submit"      element={<Submit />} />
          <Route path="/quick-swaps" element={<QuickSwaps />} />
        </Routes>
      </main>
    </div>
  );
}