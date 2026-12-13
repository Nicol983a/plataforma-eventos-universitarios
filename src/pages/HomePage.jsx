import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage = () => {
  const { events, participants, enrollments, loading, getEnrolledParticipantsByEvent } =
    useAppContext();

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <section className="hero-banner p-4 p-md-5 mb-4">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <h1 className="display-6 fw-bold mb-2">
              Plataforma de Gestión de Eventos Universitarios
            </h1>
            <p className="lead mb-4 opacity-75">
              Centraliza conferencias, talleres y seminarios académicos. Registra participantes,
              gestiona inscripciones y controla aforos en tiempo real.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/eventos" className="btn btn-light fw-semibold px-4">
                <i className="bi bi-calendar-plus me-2"></i>Gestionar Eventos
              </Link>
              <Link to="/participantes" className="btn btn-outline-light px-4">
                <i className="bi bi-person-plus me-2"></i>Registrar Participantes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="row g-3 mb-4" aria-label="Resumen estadístico">
        <div className="col-md-4">
          <div className="card stat-card shadow-sm border-0 p-3 bg-white">
            <span className="text-muted small fw-semibold">Eventos Publicados</span>
            <h2 className="fw-bold mb-0 mt-1">{events.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card shadow-sm border-0 p-3 bg-white">
            <span className="text-muted small fw-semibold">Participantes Registrados</span>
            <h2 className="fw-bold mb-0 mt-1">{participants.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card shadow-sm border-0 p-3 bg-white">
            <span className="text-muted small fw-semibold">Inscripciones Activas</span>
            <h2 className="fw-bold mb-0 mt-1">{enrollments.length}</h2>
          </div>
        </div>
      </section>

      <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Próximos Eventos Destacados</h4>
          <Link to="/eventos" className="text-decoration-none fw-semibold">
            Ver todos <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <div className="row g-4">
          {events.slice(0, 3).map((event) => (
            <div className="col-md-6 col-lg-4" key={event.id}>
              <EventCard
                event={event}
                enrolledCount={getEnrolledParticipantsByEvent(event.id).length}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
