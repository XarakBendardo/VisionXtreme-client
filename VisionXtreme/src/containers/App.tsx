import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import UserProjectPage from "./UserProjectPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/project" element={<UserProjectPage />} />
      </Routes>
    </Router>
  );
}
