import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  adminCreateProperty,
  adminDeleteProperty,
  adminLogin,
  adminLogout,
  adminUpdateProperty,
  adminUploadFiles,
  fetchProperties,
  getToken,
} from '../api';
import './Admin.css';

const emptyForm = {
  title: '',
  description: '',
  price: '',
  location: 'Rohini, New Delhi',
  sector: '',
  property_type: 'Flat',
  ownership_type: 'Freehold',
  bedrooms: 2,
  bathrooms: 2,
  area_sqft: 0,
  status: 'For Sale',
  featured: false,
  images: [],
  video_url: '',
};

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await adminLogin(username, password);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <h1>Admin Login</h1>
        <p>Goel Property — single admin access only</p>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-group">
          <label>Username</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}

function PropertyForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const addImageUrl = () => {
    if (!imageUrl.trim()) return;
    update('images', [...form.images, imageUrl.trim()]);
    setImageUrl('');
  };

  const removeImage = (i) => update('images', form.images.filter((_, idx) => idx !== i));

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    setError('');
    try {
      const urls = await adminUploadFiles(files);
      update('images', [...form.images, ...urls]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onSave({
        ...form,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        area_sqft: Number(form.area_sqft),
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-row">
        <div className="form-group">
          <label>Title *</label>
          <input value={form.title} onChange={(e) => update('title', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Price (₹) *</label>
          <input type="number" value={form.price} onChange={(e) => update('price', e.target.value)} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Location *</label>
          <input
            value={form.location}
            onChange={(e) => update('location', e.target.value)}
            placeholder="Rohini, New Delhi"
            required
          />
        </div>
        <div className="form-group">
          <label>Rohini Sector *</label>
          <input
            value={form.sector}
            onChange={(e) => update('sector', e.target.value)}
            placeholder="e.g. 7, 11, 22, 37"
            required
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Property Type</label>
          <select value={form.property_type} onChange={(e) => update('property_type', e.target.value)}>
            <option>Flat</option>
            <option>Plot</option>
            <option>Floor</option>
            <option>Commercial Shop</option>
          </select>
        </div>
        <div className="form-group">
          <label>Ownership</label>
          <select
            value={form.ownership_type || 'Freehold'}
            onChange={(e) => update('ownership_type', e.target.value)}
          >
            <option>Freehold</option>
            <option>Leasehold</option>
          </select>
        </div>
        <div className="form-group">
          <label>Status (Sale / Rent)</label>
          <select value={form.status} onChange={(e) => update('status', e.target.value)}>
            <option>For Sale</option>
            <option>For Rent</option>
          </select>
        </div>
        <div className="form-group">
          <label>Bedrooms</label>
          <input type="number" value={form.bedrooms} onChange={(e) => update('bedrooms', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Bathrooms</label>
          <input type="number" value={form.bathrooms} onChange={(e) => update('bathrooms', e.target.value)} />
        </div>
        <div className="form-group">
          <label>Area (sq.ft)</label>
          <input type="number" value={form.area_sqft} onChange={(e) => update('area_sqft', e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label>Description *</label>
        <textarea value={form.description} onChange={(e) => update('description', e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Video URL (YouTube or direct .mp4 link)</label>
        <input value={form.video_url} onChange={(e) => update('video_url', e.target.value)} placeholder="https://..." />
      </div>
      <label className="checkbox-row">
        <input type="checkbox" checked={form.featured} onChange={(e) => update('featured', e.target.checked)} />
        Featured property
      </label>

      <div className="form-group">
        <label>Images</label>
        <div className="image-add-row">
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Paste image URL"
          />
          <button type="button" className="btn btn-outline btn-sm" onClick={addImageUrl}>
            Add URL
          </button>
          <label className="btn btn-outline btn-sm upload-label">
            {uploading ? 'Uploading...' : 'Upload Files'}
            <input type="file" accept="image/*,video/*" multiple hidden onChange={handleUpload} />
          </label>
        </div>
        <div className="admin-image-list">
          {form.images.map((src, i) => (
            <div key={src + i} className="admin-image-item">
              {/\.(mp4|webm|mov)/i.test(src) ? (
                <span className="thumb-video">Video</span>
              ) : (
                <img src={src} alt="" />
              )}
              <button type="button" onClick={() => removeImage(i)}>
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="admin-form-actions">
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Save Property
        </button>
      </div>
    </form>
  );
}

function AdminDashboard() {
  const [properties, setProperties] = useState([]);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  const load = () => fetchProperties().then(setProperties);

  useEffect(() => {
    load();
  }, []);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin');
    window.location.reload();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this property?')) return;
    await adminDeleteProperty(id);
    load();
  };

  if (creating || editing) {
    const initial = editing
      ? { ...editing, price: editing.price, images: [...editing.images] }
      : emptyForm;

    return (
      <div className="admin-dashboard container">
        <h2>{editing ? 'Edit Property' : 'Add Property'}</h2>
        <PropertyForm
          initial={initial}
          onCancel={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSave={async (data) => {
            if (editing) await adminUpdateProperty(editing.id, data);
            else await adminCreateProperty(data);
            setCreating(false);
            setEditing(null);
            load();
          }}
        />
      </div>
    );
  }

  return (
    <div className="admin-dashboard container">
      <div className="admin-top">
        <div>
          <h1>Admin Panel</h1>
          <p>Upload property details, images & videos for Rohini listings</p>
        </div>
        <div className="admin-top-actions">
          <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>
            + Add Property
          </button>
          <button type="button" className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Sector</th>
              <th>Location</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.title}</strong>
                  {p.featured && <span className="badge badge-featured" style={{ marginLeft: 8 }}>Featured</span>}
                </td>
                <td>{p.sector ? `Sector-${p.sector}` : '—'}</td>
                <td>{p.location}</td>
                <td>₹{p.price.toLocaleString('en-IN')}</td>
                <td>{p.status}</td>
                <td className="admin-actions">
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing(p)}>
                    Edit
                  </button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState(!!getToken());

  return (
    <Routes>
      <Route
        path="/"
        element={
          authed ? (
            <Navigate to="/admin/dashboard" replace />
          ) : (
            <AdminLogin onLogin={() => setAuthed(true)} />
          )
        }
      />
      <Route
        path="/dashboard"
        element={authed ? <AdminDashboard /> : <Navigate to="/admin" replace />}
      />
    </Routes>
  );
}
