import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProperty } from '../api';
import { formatListingPrice } from '../utils/whatsapp';
import { isFavorite, toggleFavorite } from '../utils/favorites';
import './PropertyDetail.css';

function isVideoUrl(url) {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url || '');
}

function youtubeEmbed(url) {
  if (!url) return '';
  if (url.includes('embed/')) return url;
  const match = url.match(/(?:v=|youtu\.be\/)([\w-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchProperty(id)
      .then((p) => {
        setProperty(p);
        setActiveImage(0);
        setFav(isFavorite(p.id));
      })
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    const handler = () => setFav(isFavorite(id));
    window.addEventListener('favorites-changed', handler);
    return () => window.removeEventListener('favorites-changed', handler);
  }, [id]);

  if (loading) return <div className="loading-screen">Loading property...</div>;
  if (!property) {
    return (
      <div className="empty-state container">
        <h3>Property not found</h3>
        <Link to="/properties" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to listings
        </Link>
      </div>
    );
  }

  const images = property.images?.length
    ? property.images
    : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200'];

  const locationLabel = property.sector
    ? `Rohini Sector-${property.sector}, New Delhi`
    : property.location;

  return (
    <main className="detail-page container">
      <Link to="/properties" className="back-link">
        ← All Properties
      </Link>

      <div className="detail-gallery">
        <div className="detail-main-media">
          {isVideoUrl(images[activeImage]) ? (
            <video src={images[activeImage]} controls playsInline />
          ) : (
            <img src={images[activeImage]} alt={property.title} />
          )}
        </div>
        {images.length > 1 && (
          <div className="detail-thumbs">
            {images.map((src, i) => (
              <button
                key={`${src}-${i}`}
                type="button"
                className={i === activeImage ? 'active' : ''}
                onClick={() => setActiveImage(i)}
              >
                {isVideoUrl(src) ? (
                  <span className="thumb-video">▶ Video</span>
                ) : (
                  <img src={src} alt="" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {property.video_url && (
        <section className="detail-video-section">
          <h2>Property Video</h2>
          {property.video_url.includes('youtube') || property.video_url.includes('youtu.be') ? (
            <div className="video-embed">
              <iframe src={youtubeEmbed(property.video_url)} title="Property video" allowFullScreen />
            </div>
          ) : (
            <video src={property.video_url} controls className="detail-video" />
          )}
        </section>
      )}

      <div className="detail-layout">
        <div className="detail-info">
          <div className="detail-badges">
            <span className={`badge ${property.status === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}>
              {property.status}
            </span>
            <span className="badge badge-featured">{property.property_type}</span>
            {property.ownership_type && (
              <span className="badge badge-lease">{property.ownership_type}</span>
            )}
          </div>
          <h1>{property.title}</h1>
          <p className="detail-location">📍 {locationLabel}</p>
          <p className="detail-price">{formatListingPrice(property)}</p>

          <ul className="detail-specs">
            {property.bedrooms > 0 && (
              <li>
                <strong>{property.bedrooms}</strong> Bedrooms
              </li>
            )}
            {property.bathrooms > 0 && (
              <li>
                <strong>{property.bathrooms}</strong> Bathrooms
              </li>
            )}
            {property.area_sqft > 0 && (
              <li>
                <strong>{property.area_sqft}</strong> sq.ft
              </li>
            )}
          </ul>

          <h2>Description</h2>
          <p className="detail-description">{property.description}</p>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <h3>Save this listing</h3>
            <p>Add to favourites to compare freehold flats across Rohini sectors.</p>
            <button
              type="button"
              className={`btn btn-primary ${fav ? 'fav-active' : ''}`}
              style={{ width: '100%' }}
              onClick={() => {
                toggleFavorite(property.id);
                setFav(isFavorite(property.id));
              }}
            >
              {fav ? '♥ Saved to Favorites' : '♡ Add to Favorites'}
            </button>
            <p className="sidebar-note">To enquire, use WhatsApp in the page footer.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
