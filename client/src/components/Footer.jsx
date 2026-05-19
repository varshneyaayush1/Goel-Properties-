import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, propertyInquiryMessage } from '../utils/whatsapp';
import { OFFICE } from '../constants/listings';
import './Footer.css';

export default function Footer({ config }) {
  const waUrl = config
    ? buildWhatsAppUrl(config.whatsappNumber, propertyInquiryMessage())
    : null;

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-brand">Goel Property</h3>
          <p>
            Flats · Plots · Floors · Shops in Rohini Sector 1–37. Freehold & leasehold — sale &
            rent. Fair deals by Dheeraj Goel & Aayush Varshney.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/properties">All Properties</Link>
          <Link to="/properties?status=For Rent">For Rent</Link>
          <Link to="/favorites">My Favorites</Link>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h4>Office</h4>
          <p className="footer-office">{OFFICE.address}</p>
          <p>{OFFICE.city}</p>
          <p className="footer-specialty">Loan assistance · Min. interest rate</p>
        </div>
      </div>
      <div className="footer-bottom container">
        {waUrl && (
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="footer-wa-single btn btn-whatsapp">
            Contact on WhatsApp
          </a>
        )}
        <p>© {new Date().getFullYear()} Goel Property. All rights reserved.</p>
      </div>
    </footer>
  );
}
