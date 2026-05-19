import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { getFavorites } from '../utils/favorites';

export default function Favorites({ properties }) {
  const [ids, setIds] = useState([]);

  useEffect(() => {
    const update = () => setIds(getFavorites());
    update();
    window.addEventListener('favorites-changed', update);
    return () => window.removeEventListener('favorites-changed', update);
  }, []);

  const favProperties = properties.filter((p) => ids.includes(p.id));

  return (
    <main className="page-properties container">
      <header className="page-header">
        <h1 className="section-title">My Favorites</h1>
        <p className="section-sub">Properties you saved — stored on this device only</p>
      </header>

      {favProperties.length === 0 ? (
        <div className="empty-state">
          <h3>No favorites yet</h3>
          <p>Tap the heart on any property to save it here</p>
          <Link to="/properties" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="property-grid">
          {favProperties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </main>
  );
}
