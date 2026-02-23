import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useEvents } from './context/EventsContext';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import EventDetail from './pages/EventDetail';
import AdminDashboard from './pages/AdminDashboard';
import ExecutiveDashboard from './pages/ExecutiveDashboard';
import NotificationToast from './components/features/NotificationToast';

function App() {
  const { userRole } = useEvents();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12 px-4 md:px-6 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/event/:id" element={<EventDetail />} />
          <Route
            path="/admin"
            element={userRole === 'admin' ? <AdminDashboard /> : <Navigate to="/" />}
          />

        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-primary-dark text-white/80 text-center py-6 mt-12">
        <p className="text-sm">
          © {new Date().getFullYear()} Info<span className="text-accent font-semibold">Kegiatan</span> — Pemerintah Kota Semarang
        </p>
        <p className="text-xs text-white/50 mt-1">Sistem Informasi Kegiatan Proaktif v2.0</p>
      </footer>

      <NotificationToast />
    </div>
  );
}

export default App;
