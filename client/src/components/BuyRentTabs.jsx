import { Link, useSearchParams } from 'react-router-dom';
import './BuyRentTabs.css';

export default function BuyRentTabs({ basePath = '/properties' }) {
  const [params] = useSearchParams();
  const current = params.get('status') || 'all';

  const build = (status) => {
    const next = new URLSearchParams(params);
    if (status === 'all') next.delete('status');
    else next.set('status', status);
    const q = next.toString();
    return q ? `${basePath}?${q}` : basePath;
  };

  return (
    <div className="buy-rent-tabs">
      <Link to={build('all')} className={`brt-tab ${current === 'all' ? 'active' : ''}`}>
        All Listings
      </Link>
      <Link to={build('For Sale')} className={`brt-tab brt-buy ${current === 'For Sale' ? 'active' : ''}`}>
        Buy Property
      </Link>
      <Link to={build('For Rent')} className={`brt-tab brt-rent ${current === 'For Rent' ? 'active' : ''}`}>
        Property for Rent
      </Link>
    </div>
  );
}
