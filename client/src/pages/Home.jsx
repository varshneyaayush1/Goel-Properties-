import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import BuyRentTabs from '../components/BuyRentTabs';
import PropertyTypeCards from '../components/PropertyTypeCards';
import SectorGrid from '../components/SectorGrid';
import LoanSection from '../components/LoanSection';
import OfficeSection from '../components/OfficeSection';
import './Home.css';

const HIGHLIGHTS = [
  { title: 'Flats', text: '1–4 BHK freehold & leasehold flats', link: '/properties?type=Flat' },
  { title: 'Plots', text: 'Residential plots all sectors', link: '/properties?type=Plot' },
  { title: 'Floors', text: 'Builder & independent floors', link: '/properties?type=Floor' },
  { title: 'Shops', text: 'Commercial shops & showrooms', link: '/properties?type=Commercial Shop' },
];

export default function Home({ properties, config }) {
  const featured = properties.filter((p) => p.featured).slice(0, 4);
  const forRent = properties.filter((p) => p.status === 'For Rent').slice(0, 4);
  const latest = properties.slice(0, 6);

  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">Dheeraj Goel · Aayush Varshney · Rohini & Pitampura</p>
            <div className="deal-badge">
              <span className="badge-pulse"></span> 100% CORRECT DOCUMENTATION ASSURED
            </div>
            <h1>
              Flats · Plots · Floors · Shops
              <span>Sector 1 to 37 & Pitampura</span>
            </h1>
            <p className="hero-desc">
              {config?.tagline ||
                'Premium freehold & leasehold properties in Rohini (Sectors 1–37) & Pitampura — Fair deals, rent & sale, easy loan assistance.'}
            </p>
            <div className="hero-actions">
              <Link to="/properties?status=For Sale" className="btn btn-primary">
                Buy Property
              </Link>
              <Link to="/properties?status=For Rent" className="btn btn-rent">
                Property for Rent
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-main">
              <svg viewBox="0 0 800 920" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', borderRadius: '20px', display: 'block' }}>
                <defs>
                  <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C9A227" />
                    <stop offset="100%" stopColor="#8E6E16" />
                  </linearGradient>
                  <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255, 255, 255, 0.12)" />
                    <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
                  </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#bgGrad)" />
                <circle cx="400" cy="410" r="320" stroke="rgba(201, 162, 39, 0.08)" strokeWidth="1" />
                <circle cx="400" cy="410" r="240" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
                
                <g transform="translate(125, 140)">
                  <circle cx="450" cy="80" r="50" fill="rgba(201, 162, 39, 0.12)" filter="blur(8px)" />
                  <circle cx="450" cy="80" r="30" fill="#C9A227" opacity="0.15" />
                  <rect x="80" y="200" width="440" height="280" rx="8" fill="#1e293b" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" />
                  <rect x="50" y="280" width="320" height="200" rx="6" fill="url(#glassGrad)" stroke="rgba(201, 162, 39, 0.25)" strokeWidth="1.5" />
                  <rect x="120" y="150" width="380" height="160" rx="6" fill="#0f172a" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="2" />
                  <rect x="420" y="150" width="60" height="330" fill="url(#goldGrad)" opacity="0.9" rx="4" />
                  <rect x="150" y="170" width="220" height="100" rx="4" fill="rgba(201, 162, 39, 0.05)" stroke="rgba(201, 162, 39, 0.3)" strokeWidth="1" />
                  <line x1="260" y1="170" x2="260" y2="270" stroke="rgba(201, 162, 39, 0.25)" strokeWidth="1" />
                  <line x1="150" y1="220" x2="370" y2="220" stroke="rgba(201, 162, 39, 0.25)" strokeWidth="1" />
                  <line x1="120" y1="310" x2="120" y2="480" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
                  <line x1="130" y1="310" x2="130" y2="480" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
                  <line x1="140" y1="310" x2="140" y2="480" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
                  <rect x="200" y="380" width="60" height="100" rx="2" fill="#0f172a" stroke="url(#goldGrad)" strokeWidth="2" />
                  <circle cx="245" cy="430" r="3.5" fill="#C9A227" />
                  <rect x="70" y="320" width="100" height="100" fill="rgba(201, 162, 39, 0.15)" filter="blur(6px)" />
                  <rect x="170" y="180" width="160" height="70" fill="rgba(201, 162, 39, 0.15)" filter="blur(6px)" />
                  <path d="M 330 462 Q 340 448 360 448 L 420 448 Q 440 448 450 462 Z" fill="#0f172a" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
                  <circle cx="355" cy="466" r="9" fill="#0f172a" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
                  <circle cx="425" cy="466" r="9" fill="#0f172a" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
                  <line x1="0" y1="480" x2="550" y2="480" stroke="url(#goldGrad)" strokeWidth="2" />
                  <line x1="50" y1="380" x2="50" y2="480" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1.5" />
                  <circle cx="50" cy="370" r="22" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="1" />
                </g>
                <text x="400" y="740" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontFamily="Playfair Display, Georgia, serif" letterSpacing="4" opacity="0.95">YOUR DREAM HOME</text>
                <text x="400" y="775" textAnchor="middle" fill="#C9A227" fontSize="13" fontFamily="Inter, sans-serif" letterSpacing="6" opacity="0.9">ROHINI & PITAMPURA</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2 className="section-title">Buy or Rent</h2>
          <p className="section-sub">Choose sale listings or properties available on rent</p>
        </div>
        <BuyRentTabs />
      </section>

      <section className="section container">
        <div className="section-head row">
          <div>
            <h2 className="section-title">Property Types</h2>
            <p className="section-sub">
              Flats · Plots · Floors · Commercial shops · Leasehold flats — Sector 1 to 37
            </p>
          </div>
          <Link to="/properties" className="btn btn-outline">
            All Listings
          </Link>
        </div>
        <div className="highlight-row">
          {HIGHLIGHTS.map((h) => (
            <Link key={h.title} to={h.link} className="highlight-chip">
              <strong>{h.title}</strong>
              <span>{h.text}</span>
            </Link>
          ))}
        </div>
        <PropertyTypeCards />
      </section>

      <section className="section container sector-home-section">
        <div className="section-head">
          <h2 className="section-title">Sector-Wise Listings</h2>
          <p className="section-sub">Select your sector from 1 to 37 — view flats, plots & shops in that area</p>
        </div>
        <SectorGrid />
        <div className="sector-cta">
          <Link to="/properties" className="btn btn-primary">
            View Full Sector-Wise List
          </Link>
        </div>
      </section>

      {forRent.length > 0 && (
        <section className="section container rent-section">
          <div className="section-head row">
            <div>
              <h2 className="section-title">Properties for Rent</h2>
              <p className="section-sub">Leasehold & rental flats, shops — fair monthly rent</p>
            </div>
            <Link to="/properties?status=For Rent" className="btn btn-rent">
              View All for Rent
            </Link>
          </div>
          <div className="property-grid">
            {forRent.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      <LoanSection />
      <OfficeSection />

      {featured.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <h2 className="section-title">Featured Listings</h2>
            <p className="section-sub">Handpicked fair-deal properties across Rohini</p>
          </div>
          <div className="property-grid">
            {featured.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      <section className="section container">
        <div className="section-head row">
          <div>
            <h2 className="section-title">Latest Listings</h2>
            <p className="section-sub">Recently added sale & rent properties</p>
          </div>
          <Link to="/properties" className="btn btn-outline">
            View All
          </Link>
        </div>
        <div className="property-grid">
          {latest.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
