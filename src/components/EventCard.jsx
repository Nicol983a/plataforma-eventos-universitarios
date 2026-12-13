import React from 'react';
import { Link } from 'react-router-dom';

const getBadgeClass = (tipo) => {
  switch (tipo) {
    case 'Conferencia':
      return 'badge-conferencia';
    case 'Taller':
      return 'badge-taller';
    case 'Seminario':
      return 'badge-seminario';
    default:
      return 'bg-secondary text-white';
  }
};

const EventCard = ({ event, enrolledCount = 0, onEdit, onDelete }) => {
  const occupancy = Math.min(
    100,
    Math.round((enrolledCount / (Number(event.cupoMaximo) || 1)) * 100)
  );
  const isFull = enrolledCount >= Number(event.cupoMaximo);

  return (
    <article className="card h-100 card-hover bg-white" data-testid={`event-card-${event.id}`}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className={`badge rounded-pill px-3 py-2 ${getBadgeClass(event.tipo)}`}>
            {event.tipo}
          </span>
          <span className="badge bg-light text-dark border">{event.modalidad}</span>
        </div>

        <h5 className="card-title fw-bold mb-2">{event.titulo}</h5>
        <p className="card-text text-muted small flex-grow-1">{event.descripcion}</p>

        <ul className="list-unstyled small text-secondary mb-3">
          <li className="mb-1">
            <i className="bi bi-calendar3 me-2 text-primary"></i>
            {event.fecha} · {event.hora}
          </li>
          <li className="mb-1">
            <i className="bi bi-geo-alt me-2 text-primary"></i>
            {event.lugar}
          </li>
          <li>
            <i className="bi bi-person-badge me-2 text-primary"></i>
            {event.ponente}
          </li>
        </ul>

        <div className="mb-3">
          <div className="d-flex justify-content-between small mb-1">
            <span>Inscritos: {enrolledCount} / {event.cupoMaximo}</span>
            <span className={isFull ? 'text-danger fw-bold' : 'text-success fw-semibold'}>
              {isFull ? 'Cupo lleno' : `${occupancy}% ocupado`}
            </span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div
              className={`progress-bar ${isFull ? 'bg-danger' : 'bg-success'}`}
              role="progressbar"
              style={{ width: `${occupancy}%` }}
              aria-valuenow={occupancy}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
        </div>

        <div className="d-flex gap-2 mt-auto">
          <Link
            to={`/eventos/${event.id}`}
            className="btn btn-sm btn-uni-primary flex-grow-1"
          >
            <i className="bi bi-eye me-1"></i>Ver e Inscribir
          </Link>
          {onEdit && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              aria-label={`Editar ${event.titulo}`}
              onClick={() => onEdit(event)}
            >
              <i className="bi bi-pencil"></i>
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              aria-label={`Eliminar ${event.titulo}`}
              onClick={() => onDelete(event.id)}
            >
              <i className="bi bi-trash"></i>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default EventCard;
