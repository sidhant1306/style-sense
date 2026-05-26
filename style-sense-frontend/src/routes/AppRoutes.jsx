import { Route, Routes } from 'react-router-dom';
import { Home } from '../components/page-specific/Home';
import { Authentication } from '../components/auth/Authentication';
import { Login } from '../components/auth/Login';
import { Logout } from '../components/auth/Logout';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';
import { Recommendation } from '../components/page-specific/Recommendation';
import { Register } from '../components/auth/Register';
import { FeaturesForm } from '../components/page-specific/FeaturesForm';
import { OAuth2Redirect } from '../components/auth/OAuth2Redirect';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Authentication />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/oauth2/redirect" element={<OAuth2Redirect />} />
      <Route path="/home" element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/recommendations" element={
        <ProtectedRoute>
          <Recommendation />
        </ProtectedRoute>
      } />
      <Route path="/features-form" element={
        <ProtectedRoute>
          <FeaturesForm />
        </ProtectedRoute>
      } />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
};
