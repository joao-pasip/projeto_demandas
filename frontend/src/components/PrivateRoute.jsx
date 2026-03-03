import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

function PrivateRoute({ children }) {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div>Carregando...</div>;
    }

    return user ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
