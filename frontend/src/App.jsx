import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
// Import pages (we will create these next)
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Search from './pages/Search';
import ProfileDetail from './pages/ProfileDetail';
import MyProfile from './pages/MyProfile';
import Interests from './pages/Interests';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminProfiles from './pages/AdminProfiles';
import About from './pages/About';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';

import useAuthStore from './store/authStore';

// Protected Route Wrapper
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && user?.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />

          {/* User Protected Routes */}
          <Route path="search" element={
            <ProtectedRoute><Search /></ProtectedRoute>
          } />
          <Route path="profile/:id" element={
            <ProtectedRoute><ProfileDetail /></ProtectedRoute>
          } />
          <Route path="my-profile" element={
            <ProtectedRoute><MyProfile /></ProtectedRoute>
          } />
          <Route path="interests" element={
            <ProtectedRoute><Interests /></ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin/dashboard" element={
            <ProtectedRoute requireAdmin={true}><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="admin/profiles" element={
            <ProtectedRoute requireAdmin={true}><AdminProfiles /></ProtectedRoute>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
