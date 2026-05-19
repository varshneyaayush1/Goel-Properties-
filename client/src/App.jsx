import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { fetchConfig, fetchProperties } from './api';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Favorites from './pages/Favorites';
import About from './pages/About';
import Admin from './pages/Admin';

export default function App() {
  const [config, setConfig] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    Promise.all([fetchConfig(), fetchProperties()])
      .then(([cfg, props]) => {
        setConfig(cfg);
        setProperties(props);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading && !isAdmin) {
    return <div className="loading-screen">Loading Goel Property...</div>;
  }

  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path="/" element={<Home properties={properties} config={config} />} />
        <Route path="/properties" element={<Properties properties={properties} />} />
        <Route path="/properties/:id" element={<PropertyDetail />} />
        <Route path="/favorites" element={<Favorites properties={properties} />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
      {!isAdmin && <Footer config={config} />}
    </>
  );
}
