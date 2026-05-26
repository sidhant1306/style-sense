import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthProvider';

export const Authentication = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  if (user) {
    navigate('/home');
    return null;
  }

  return (
    <div className="landing">
      <h1 className="landing-brand">StyleSense</h1>
      <p className="landing-tagline">
        AI-powered hairstyle and beard style recommendations, tailored to your features.
      </p>
      <div className="landing-actions">
        <button className="btn btn-primary" onClick={() => navigate('/register')}>
          Get Started
        </button>
        <button className="btn btn-outline" onClick={() => navigate('/login')}>
          Sign In
        </button>
      </div>
    </div>
  );
};
