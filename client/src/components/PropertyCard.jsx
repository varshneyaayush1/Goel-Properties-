import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { formatListingPrice } from '../utils/whatsapp';
import { isFavorite, toggleFavorite } from '../utils/favorites';
import './PropertyCard.css';

export default function PropertyCard({ property }) {
  const [fav, setFav] = useState(false);
  const image = property.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800';

  useEffect(() => {
    setFav(isFavorite(property.id));
    const handler = () => setFav(isFavorite(property.id));
    window.addEventListener('favorites-changed', handler);
    return () => window.removeEventListener('favorites-changed', handler);
  }, [property.id]);

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(property.id);
    setFav(isFavorite(property.id));
  };

  return (
    <article className="property-card">
      <Link to={`/properties/${property.id}`} className="card-media">
        <img src={image} alt={property.title} loading="lazy" />
        <div className="card-badges">
          {property.featured && <span className="badge badge-featured">Featured</span>}
          <span className={`badge ${property.status === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}>
            {property.status}
          </span>
          {property.ownership_type === 'Leasehold' && (
            <span className="badge badge-lease">Leasehold</span>
          )}
        </div>
        <button
          type="button"
          className={`fav-btn ${fav ? 'active' : ''}`}
          onClick={handleFav}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          ♥
        </button>
      </Link>
      <div className="card-body">
        <span className="card-type">
          {property.property_type}
          {property.ownership_type && property.property_type === 'Flat'
            ? ` · ${property.ownership_type}`
            : ''}
        </span>
        <Link to={`/properties/${property.id}`}>
          <h3>{property.title}</h3>
        </Link>
        <p className="card-location">
          📍 {property.sector ? `Rohini Sector-${property.sector}, New Delhi` : property.location}
        </p>
        <div className="card-meta">
          {property.bedrooms > 0 && <span>{property.bedrooms} BHK</span>}
          {property.area_sqft > 0 && <span>{property.area_sqft} sq.ft</span>}
        </div>
        <div className="card-footer">
          <strong className="card-price">{formatListingPrice(property)}</strong>
          <Link to={`/properties/${property.id}`} className="card-link">
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
