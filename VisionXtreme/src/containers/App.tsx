import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/common/ProtectedRoute";
import LoginPage from "./LoginPage";
import UserProjectPage from "./UserProjectPage";
import { AuthProvider } from "../hooks/useAuth";
import LoginCallbackPage from "./LoginCallbackPage";
import ProjectSelectionPage from "./ProjectSelectionPage";
import InfoPopup from "../components/common/InfoPopup";

export default function App() {
    return (
        <>
            <Router>
                <AuthProvider>
                    <Routes>
                        <Route path="/" element={<Navigate to="/login" replace />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/login-callback" element={<LoginCallbackPage />} />
                        <Route
                            path="/project-selection"
                            element={
                                <ProtectedRoute>
                                    <ProjectSelectionPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/project/:projectName"
                            element={
                                <ProtectedRoute>
                                    <UserProjectPage />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </AuthProvider>
            </Router>
            <InfoPopup />
        </>
    );
}
