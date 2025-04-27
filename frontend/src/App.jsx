import './App.css';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { useEffect, useState } from 'react';

import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import SkinAssessment from './pages/SkinAssessment';
import Layout from './components/Layout';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import WelcomePage from './pages/WelcomePage';
import ResetPassword from './pages/Auth/ResetPassword';
import { ForgotPassword } from './pages/Auth/ForgotPassword';
import LoadingSpinner from './components/LoadingSpinner';
import Report from './pages/Report';
import Home from './pages/Home';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userInfo = localStorage.getItem("userInfo");

    if (token && userInfo) {
      setUser(JSON.parse(userInfo));
    } else {
      setUser(null);
    }

    setLoading(false);
  }, [location]);

  if (loading) return <LoadingSpinner />;

  return (
    <Routes>
      {!user ? (
        <>
           
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      ) : (
        <>
          <Route path="/" element={<Layout />}>
            <Route index element={<WelcomePage />} />
            <Route path="assessment" element={<SkinAssessment />} />
            <Route path="chat/:chatId" element={<Chat />} />
            <Route path="report" element={<Report />} />

            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      )}
       <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;
