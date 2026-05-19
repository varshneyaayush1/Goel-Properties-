import { LOAN_INFO } from '../constants/listings';
import './LoanSection.css';

export default function LoanSection() {
  return (
    <section className="loan-section">
      <div className="container loan-inner">
        <div className="loan-content">
          <span className="loan-badge">Home Loan Support</span>
          <h2>{LOAN_INFO.title}</h2>
          <p className="loan-sub">{LOAN_INFO.subtitle}</p>
          <p className="loan-desc">
            Goel Property is here to make your <strong>best house</strong> dream easy — with{' '}
            <strong>loan assistance at minimum rate of interest</strong>. Visit our Rohini Sector-2
            office or enquire via WhatsApp in the footer.
          </p>
          <ul className="loan-list">
            {LOAN_INFO.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="loan-card">
          <div className="loan-stat">
            <strong>Low EMI</strong>
            <span>Guidance</span>
          </div>
          <div className="loan-stat">
            <strong>Fast</strong>
            <span>Processing Help</span>
          </div>
          <div className="loan-stat">
            <strong>All Banks</strong>
            <span>Tie-ups</span>
          </div>
        </div>
      </div>
    </section>
  );
}
