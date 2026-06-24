import { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';

const STORAGE_KEY = 'stylesense_recommendations';

/** Returns true only if the URL is a valid, usable image URL */
const isValidImageUrl = (url) =>
  typeof url === 'string' && url.trim() !== '' && url.startsWith('http');

export const Recommendation = () => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState(null);
  const [error, setError] = useState(false);
  const [imagesReady, setImagesReady] = useState(false);
  const [fromCache, setFromCache] = useState(false);
  // Track which images successfully loaded vs failed
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [failedImages, setFailedImages] = useState(new Set());
  const fetchedRef = useRef(false);

  /** Clean raw API/cache data: drop entries with no name, fix bad URLs */
  const sanitize = (data) => {
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (rec) =>
          rec &&
          typeof rec.hairstyleName === 'string' &&
          rec.hairstyleName.trim() !== ''
      )
      .map((rec) => ({
        ...rec,
        hairstyleImageUrl: isValidImageUrl(rec.hairstyleImageUrl)
          ? rec.hairstyleImageUrl
          : null,
        beardStyleImageUrl: isValidImageUrl(rec.beardStyleImageUrl)
          ? rec.beardStyleImageUrl
          : null,
      }));
  };

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    // Try loading from localStorage first
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        const parsed = sanitize(JSON.parse(cached));
        if (parsed.length > 0) {
          setRecommendations(parsed);
          setFromCache(true);
          return;
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    // No cache — fetch from API
    const fetchRecommendation = async () => {
      try {
        const res = await api.get('/api/ai/get-recommendations');
        const clean = sanitize(res.data);
        setRecommendations(clean);
        // Save sanitized data to localStorage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      } catch {
        setError(true);
      }
    };
    fetchRecommendation();
  }, []);

  // Preload all images before displaying the page
  const preloadImages = useCallback(() => {
    if (!recommendations || recommendations.length === 0) {
      setImagesReady(true);
      return;
    }

    const imageUrls = recommendations.flatMap((rec) => [
      rec.hairstyleImageUrl,
      rec.beardStyleImageUrl,
    ]).filter(Boolean);

    if (imageUrls.length === 0) {
      setImagesReady(true);
      return;
    }

    let loadedCount = 0;
    const totalImages = imageUrls.length;
    const successSet = new Set();
    const failSet = new Set();

    imageUrls.forEach((url) => {
      const img = new Image();
      img.onload = () => {
        successSet.add(url);
        loadedCount++;
        if (loadedCount >= totalImages) {
          setLoadedImages(successSet);
          setFailedImages(failSet);
          setImagesReady(true);
        }
      };
      img.onerror = () => {
        failSet.add(url);
        loadedCount++;
        if (loadedCount >= totalImages) {
          setLoadedImages(successSet);
          setFailedImages(failSet);
          setImagesReady(true);
        }
      };
      img.src = url;
    });

    // Safety timeout — show after 8s max even if images are slow
    const timeout = setTimeout(() => {
      setLoadedImages(successSet);
      setFailedImages(failSet);
      setImagesReady(true);
    }, 8000);
    return () => clearTimeout(timeout);
  }, [recommendations]);

  useEffect(() => {
    if (recommendations) {
      preloadImages();
    }
  }, [recommendations, preloadImages]);

  const handleNewAnalysis = () => {
    localStorage.removeItem(STORAGE_KEY);
    navigate('/features-form');
  };

  /** Only show an image if it has a valid URL AND it successfully preloaded */
  const shouldShowImage = (url) =>
    isValidImageUrl(url) && loadedImages.has(url) && !failedImages.has(url);

  if (error) {
    return (
      <div className="page">
        <div className="error-state">
          <p className="error-text">Failed to load recommendations.</p>
          <button className="btn btn-outline" onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!recommendations || !imagesReady) {
    return (
      <div className="page">
        <div className="loading-state">
          <span className="loading-scissors" role="img" aria-label="Loading">✂️</span>
          <p className="loading-text">
            {recommendations ? 'Loading style images…' : 'Finding your perfect style…'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="rec-page">
        <div className="rec-header">
          <div className="rec-header-top">
            <div>
              <h1 className="rec-title">Your Recommendations</h1>
              <p className="rec-subtitle">
                Curated styles based on your features
                {fromCache && <span className="rec-cached-badge">Saved results</span>}
              </p>
            </div>
            <button className="btn btn-outline rec-new-btn" onClick={handleNewAnalysis}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M1 7a6 6 0 0111.2-3M13 7a6 6 0 01-11.2 3"/>
                <path d="M12.2 1v3h-3M1.8 13v-3h3"/>
              </svg>
              New Analysis
            </button>
          </div>
        </div>

        <div className="rec-list">
          {recommendations.map((rec, index) => (
            <div key={index} className="rec-entry">
              <div>
                <p className="rec-section-label">Hairstyle</p>
                <h3 className="rec-style-name">{rec.hairstyleName}</h3>
                <p className="rec-style-desc" style={!shouldShowImage(rec.hairstyleImageUrl) ? { marginBottom: 0 } : undefined}>
                  {rec.hairstyleDescription}
                </p>
                {shouldShowImage(rec.hairstyleImageUrl) && (
                  <img
                    src={rec.hairstyleImageUrl}
                    alt={rec.hairstyleName}
                    className="rec-style-image"
                  />
                )}
              </div>
              <div>
                <p className="rec-section-label">Beard Style</p>
                <h3 className="rec-style-name">{rec.beardStyleName}</h3>
                <p className="rec-style-desc" style={!shouldShowImage(rec.beardStyleImageUrl) ? { marginBottom: 0 } : undefined}>
                  {rec.beardStyleDescription}
                </p>
                {shouldShowImage(rec.beardStyleImageUrl) && (
                  <img
                    src={rec.beardStyleImageUrl}
                    alt={rec.beardStyleName}
                    className="rec-style-image"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
