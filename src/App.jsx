import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import AlertBanner from './components/AlertBanner';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import ParticipantsPage from './pages/ParticipantsPage';

const AppContent = () => {
  const { error, feedback, setFeedback } = useAppContext();

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="container py-4 flex-grow-1">
        {error && <AlertBanner type="danger" message={error} />}
        {feedback && (
          <AlertBanner
            type={feedback.type}
            message={feedback.message}
            onClose={() => setFeedback(null)}
          />
        )}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/eventos" element={<EventsPage />} />
          <Route path="/eventos/:id" element={<EventDetailPage />} />
          <Route path="/participantes" element={<ParticipantsPage />} />
        </Routes>
      </main>
      <footer className="bg-white border-top py-3 text-center text-muted small">
        UniEventos © 2026 — Plataforma Académica Universitaria en React
      </footer>
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <AppProvider>
      <AppContent />
    </AppProvider>
  </BrowserRouter>
);

export default App;
