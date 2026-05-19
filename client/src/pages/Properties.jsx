import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import BuyRentTabs from '../components/BuyRentTabs';
import PropertyTypeCards from '../components/PropertyTypeCards';
import SectorGrid from '../components/SectorGrid';
import './Properties.css';

function filterProperties(properties, { search, type, status, sector, ownership }) {
  const q = search.toLowerCase();
  return properties.filter((p) => {
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      String(p.sector).includes(q);
    const matchType = !type || type === 'all' || p.property_type === type;
    const matchStatus = !status || status === 'all' || p.status === status;
    const matchSector = !sector || String(p.sector) === String(sector);
    const matchOwnership = !ownership || ownership === 'all' || p.ownership_type === ownership;
    return matchSearch && matchType && matchStatus && matchSector && matchOwnership;
  });
}

function groupBySector(list) {
  const map = {};
  for (const p of list) {
    const key = p.sector || '—';
    if (!map[key]) map[key] = [];
    map[key].push(p);
  }
  return Object.keys(map)
    .sort((a, b) => {
      if (a === '—') return 1;
      if (b === '—') return -1;
      return Number(a) - Number(b);
    })
    .map((sector) => ({ sector, items: map[sector] }));
}

export default function Properties({ properties }) {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [groupBySectorView, setGroupBySectorView] = useState(true);

  const type = params.get('type') || 'all';
  const status = params.get('status') || 'all';
  const sector = params.get('sector') || '';
  const ownership = params.get('ownership') || 'all';

  const filtered = useMemo(
    () => filterProperties(properties, { search, type, status, sector, ownership }),
    [properties, search, type, status, sector, ownership]
  );

  const grouped = useMemo(() => {
    if (sector || !groupBySectorView) return null;
    return groupBySector(filtered);
  }, [filtered, sector, groupBySectorView]);

  const rentCount = properties.filter((p) => p.status === 'For Rent').length;
  const saleCount = properties.filter((p) => p.status === 'For Sale').length;

  const pageTitle = status === 'For Rent'
    ? 'Properties for Rent'
    : status === 'For Sale'
      ? 'Properties for Sale'
      : 'All Properties';

  const subtitle =
    sector
      ? `Rohini Sector-${sector} — flats, plots, floors & shops`
      : 'Rohini Sector 1 to 37 — flats, plots, floors, commercial shops · freehold & leasehold';

  return (
    <main className="page-properties">
      <div className="container">
        <header className="page-header">
          <h1 className="section-title">{pageTitle}</h1>
          <p className="section-sub">{subtitle}</p>
          <p className="page-counts">
            <span>{saleCount} for sale</span> · <span>{rentCount} for rent</span>
          </p>
        </header>

        <BuyRentTabs />

        <section className="browse-block">
          <h2 className="browse-title">Browse by Property Type</h2>
          <PropertyTypeCards />
        </section>

        <section className="browse-block">
          <h2 className="browse-title">Browse by Sector (1 – 37)</h2>
          <p className="browse-hint">Tap a sector to see listings in that pocket of Rohini</p>
          <SectorGrid />
        </section>

        <section className="listings-block">
          <div className="listings-toolbar">
            <input
              type="search"
              className="search-input"
              placeholder="Search title, sector, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {!sector && (
              <label className="group-toggle">
                <input
                  type="checkbox"
                  checked={groupBySectorView}
                  onChange={(e) => setGroupBySectorView(e.target.checked)}
                />
                Group by sector
              </label>
            )}
            {(sector || type !== 'all' || ownership !== 'all') && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setParams({})}
              >
                Clear all filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No properties found</h3>
              <p>Try another sector or property type, or check back soon</p>
            </div>
          ) : grouped ? (
            grouped.map(({ sector: s, items }) => (
              <section key={s} className="sector-group">
                <h3 className="sector-group-title">
                  Rohini Sector-{s}
                  <span>{items.length} listing{items.length !== 1 ? 's' : ''}</span>
                </h3>
                <div className="property-grid">
                  {items.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="property-grid">
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
