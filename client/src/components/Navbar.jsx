import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getFavorites } from '../utils/favorites';
import './Navbar.css';

export default function Navbar() {
  const [favCount, setFavCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setFavCount(getFavorites().length);
    update();
    window.addEventListener('favorites-changed', update);
    return () => window.removeEventListener('favorites-changed', update);
  }, []);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark">G</span>
          <span>
            <strong>Goel Property</strong>
            <small>Rohini Sec 1–37</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/properties" onClick={() => setMenuOpen(false)}>
            Properties
          </NavLink>
          <NavLink to="/properties?status=For Rent" onClick={() => setMenuOpen(false)} className="nav-rent">
            For Rent
          </NavLink>
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)} className="fav-link">
            Favorites
            {favCount > 0 && <span className="fav-badge">{favCount}</span>}
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <Link to="/admin" className="nav-admin" onClick={() => setMenuOpen(false)}>
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
