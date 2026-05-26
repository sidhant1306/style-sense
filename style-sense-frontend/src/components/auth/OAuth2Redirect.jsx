import { useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthProvider';

export const OAuth2Redirect = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);

  useEffect(() => {
    const token = searchParams.get('token');
    const email = searchParams.get('email');
    const displayName = searchParams.get('displayName');

    if (token) {
      authContext.login(token, { email, username: displayName });
      navigate('/home');
    } else {
      navigate('/login');
    }
  }, []);

  return (
    <div className="oauth-redirect">
      <div className="loading-spinner" />
      <p className="oauth-text">Signing you in...</p>
    </div>
  );
};
