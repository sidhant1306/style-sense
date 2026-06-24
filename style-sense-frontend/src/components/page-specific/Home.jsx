import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { api } from '../../services/api';

export const Home = () => {
  const [hairstyles, setHairstyles] = useState([]);
  const [beardStyles, setBeardStyles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedImages, setFailedImages] = useState(new Set());
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

  const formatName = (name) =>
    name.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const handleImgError = (imageKey) => {
    setFailedImages((prev) => new Set(prev).add(imageKey));
  };

  useEffect(() => {
    const fetchStyles = async () => {
      try {
        const [hairRes, beardRes] = await Promise.all([
          api.get('/api/hairstyles/get-all-hairstyles'),
          api.get('/api/beardstyles/get-all-beardstyles'),
        ]);
        setHairstyles(hairRes.data);
        setBeardStyles(beardRes.data);
      } catch {
        toast.error('Error fetching styles. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchStyles();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <div className="loading-state">
          <span className="loading-scissors" role="img" aria-label="Loading">✂️</span>
          <p className="loading-text">Loading styles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div style={{ flex: 1, paddingBottom: '40px' }}>
        <div className="home-header">
          <div>
            <h1 className="home-title">Lookbook</h1>
            <p className="home-subtitle">Explore trending hairstyles & beard styles</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/features-form')}>
            Get Styled
          </button>
        </div>

        <p className="section-label">Hairstyles</p>
        <div className="lookbook-grid">
          {hairstyles
            .filter((style) => !failedImages.has(`hair-${style.hairstyleId}`))
            .map((style) => (
            <div key={style.hairstyleId} className="lookbook-item">
              <img
                src={`${baseURL}${style.imageUrl}`}
                alt={style.hairstyleName}
                className="lookbook-image"
                onError={() => handleImgError(`hair-${style.hairstyleId}`)}
              />
              <p className="lookbook-name">{formatName(style.hairstyleName)}</p>
            </div>
          ))}
        </div>

        <p className="section-label">Beard Styles</p>
        <div className="lookbook-grid">
          {beardStyles
            .filter((style) => !failedImages.has(`beard-${style.beardStyleId}`))
            .map((style) => (
            <div key={style.beardStyleId} className="lookbook-item">
              <img
                src={`${baseURL}${style.imageUrl}`}
                alt={style.beardStyleName}
                className="lookbook-image"
                onError={() => handleImgError(`beard-${style.beardStyleId}`)}
              />
              <p className="lookbook-name">{formatName(style.beardStyleName)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

