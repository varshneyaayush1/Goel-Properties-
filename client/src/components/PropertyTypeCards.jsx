import { Link, useSearchParams } from 'react-router-dom';
import { PROPERTY_TYPES } from '../constants/listings';
import './PropertyTypeCards.css';

export default function PropertyTypeCards({ basePath = '/properties' }) {
  const [params] = useSearchParams();

  const linkFor = (typeId) => {
    const next = new URLSearchParams(params);
    next.set('type', typeId);
    return `${basePath}?${next.toString()}`;
  };

  const leaseholdLink = () => {
    const next = new URLSearchParams(params);
    next.set('ownership', 'Leasehold');
    return `${basePath}?${next.toString()}`;
  };

  return (
    <section className="ptype-section">
      <div className="ptype-grid">
        {PROPERTY_TYPES.map((t) => (
          <Link key={t.id} to={linkFor(t.id)} className="ptype-card">
            <span className="ptype-icon">{t.icon}</span>
            <h3>{t.label}</h3>
            <p>{t.desc}</p>
            <span className="ptype-cta">View listings →</span>
          </Link>
        ))}
        <Link to={leaseholdLink()} className="ptype-card ptype-leasehold">
          <span className="ptype-icon">📋</span>
          <h3>Leasehold Flats</h3>
          <p>Leasehold flats for sale & rent across Rohini</p>
          <span className="ptype-cta">View leasehold →</span>
        </Link>
      </div>
    </section>
  );
}
