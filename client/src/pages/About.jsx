import { Link } from 'react-router-dom';
import { OFFICE, LOAN_INFO, PROPERTY_TYPES } from '../constants/listings';
import OfficeSection from '../components/OfficeSection';
import LoanSection from '../components/LoanSection';
import './About.css';

export default function About() {
  return (
    <main className="about-page">
      <div className="container">
        <header className="page-header">
          <h1 className="section-title">About Goel Property</h1>
          <p className="section-sub">
            Rohini Sector 1 to 37 — flats, plots, floors, commercial shops · freehold & leasehold
          </p>
        </header>

        <div className="about-grid">
          <section className="about-card">
            <h2>Who We Are</h2>
            <p>
              <strong>Goel Property</strong> is run by <strong>Dheeraj Goel</strong> and{' '}
              <strong>Aayush Varshney</strong> from our office at{' '}
              <strong>{OFFICE.address}</strong>.
            </p>
            <p>
              We cover <strong>all Rohini sectors from 1 to 37</strong> with listings for{' '}
              <strong>flats, plots, builder floors, and commercial shops</strong> — both{' '}
              <strong>freehold and leasehold</strong>, for <strong>sale and rent</strong>.
            </p>
          </section>

          <section className="about-card">
            <h2>What We Offer</h2>
            <ul className="about-list">
              {PROPERTY_TYPES.map((t) => (
                <li key={t.id}>
                  <Link to={`/properties?type=${encodeURIComponent(t.id)}`}>
                    {t.label} — {t.desc}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/properties?ownership=Leasehold">Leasehold flats — sale & rent</Link>
              </li>
              <li>
                <Link to="/properties?status=For Rent">Properties for rent</Link>
              </li>
            </ul>
          </section>

          <section className="about-card highlight">
            <h2>{LOAN_INFO.title}</h2>
            <p>{LOAN_INFO.subtitle}</p>
            <p>
              We are here to help you get your <strong>best house easily</strong> — with home loan
              assistance at <strong>minimum rate of interest</strong> and full documentation support.
            </p>
          </section>
        </div>
      </div>

      <LoanSection />
      <OfficeSection />
    </main>
  );
}
