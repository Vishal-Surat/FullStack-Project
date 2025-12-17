import { Routes, Route } from "react-router-dom";
import LoginPage from "./Pages/Login/LoginPage";
import RegisterPage from "./Pages/Register/RegisterPage";
import LeaderDashboard from "./Pages/Dashboard/LeaderDashboard";
import ClientDashboard from "./Pages/Dashboard/ClientDashboard";
import VerifyEmail from "./Pages/VerifyEmail";
import LeaderClientDetail from "./Pages/Dashboard/LeaderClientDetail";  


function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email/:token" element={<VerifyEmail />} />
      <Route path="/leader-dashboard" element={<LeaderDashboard />} />
      <Route path="/client-dashboard" element={<ClientDashboard />} />
      <Route path="/leader" element={<LeaderDashboard />} />
      <Route path="/leader/:id" element={<LeaderClientDetail />} />
      <Route path="/client" element={<ClientDashboard />} />
    </Routes>

  );
}

export default App;
