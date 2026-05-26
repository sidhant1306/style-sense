import { useNavigate } from 'react-router-dom';
import { useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import { AuthContext } from '../../contexts/AuthProvider';

export const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate();
    const { loading, user } = useContext(AuthContext);

    useEffect(() => {
        if (!loading && !user) {
            toast.error("You must be logged in to access this page.");
            navigate("/");
        }
    }, [loading, user, navigate]);

    if (loading) return null;

    return children;
};
