import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from './LoginPage';
import UserProjectPage from './UserProjectPage';
import { AuthProvider } from '../hooks/useAuth';

export default function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}
                    <Route path="/" element={<LoginPage />} />
                    <Route
                        path="/project"
                        element={
                            <ProtectedRoute>
                                <UserProjectPage />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </Router>
        </AuthProvider>
    );
}
