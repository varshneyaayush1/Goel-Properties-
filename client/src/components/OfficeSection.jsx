import { OFFICE } from '../constants/listings';
import './OfficeSection.css';

export default function OfficeSection() {
  return (
    <section className="office-section container">
      <div className="office-card">
        <div className="office-pin">📍</div>
        <div>
          <h2>{OFFICE.title}</h2>
          <p className="office-address">{OFFICE.address}</p>
          <p className="office-city">{OFFICE.city}</p>
          <p className="office-note">{OFFICE.note}</p>
          <p className="office-services">
            <strong>We deal in:</strong> Flats · Plots · Floors · Commercial Shops — Sector 1 to 37
            · Freehold & Leasehold · Sale & Rent
          </p>
        </div>
      </div>
    </section>
  );
}
