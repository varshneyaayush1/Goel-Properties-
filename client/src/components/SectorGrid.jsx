import { Link, useSearchParams } from 'react-router-dom';
import { ROHINI_SECTORS } from '../constants/listings';
import './SectorGrid.css';

export default function SectorGrid({ basePath = '/properties', compact = false }) {
  const [params] = useSearchParams();
  const activeSector = params.get('sector');

  const linkFor = (sector) => {
    const next = new URLSearchParams(params);
    next.set('sector', sector);
    return `${basePath}?${next.toString()}`;
  };

  return (
    <div className={`sector-grid-wrap ${compact ? 'compact' : ''}`}>
      <div className="sector-grid">
        {ROHINI_SECTORS.map((s) => (
          <Link
            key={s}
            to={linkFor(s)}
            className={`sector-btn ${activeSector === s ? 'active' : ''}`}
          >
            {s}
          </Link>
        ))}
      </div>
      {activeSector && (
        <Link
          to={basePath}
          className="sector-clear"
          onClick={(e) => {
            e.preventDefault();
            const next = new URLSearchParams(params);
            next.delete('sector');
            const q = next.toString();
            window.location.href = q ? `${basePath}?${q}` : basePath;
          }}
        >
          Clear sector filter
        </Link>
      )}
    </div>
  );
}
