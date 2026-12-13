import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import LoadingSpinner from '../components/LoadingSpinner';

const EventDetailPage = () => {
  const { id } = useParams();
  const {
    events,
    participants,
    loading,
    enrollParticipant,
    cancelEnrollment,
    getEnrolledParticipantsByEvent,
  } = useAppContext();

  const [selectedParticipantId, setSelectedParticipantId] = useState('');
  const [enrollError, setEnrollError] = useState('');

  if (loading) return <LoadingSpinner />;

  const event = events.find((ev) => String(ev.id) === String(id));
  if (!event) {
    return (
      <div className="alert alert-warning">
        Evento no encontrado. <Link to="/eventos">Volver a eventos</Link>
      </div>
    );
  }

  const enrolledList = getEnrolledParticipantsByEvent(event.id);
  const availableParticipants = participants.filter(
    (p) => !enrolledList.some((enrolled) => String(enrolled.id) === String(p.id))
  );

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!selectedParticipantId) {
      setEnrollError('Selecciona un participante para inscribir.');
      return;
    }
    setEnrollError('');
    try {
      await enrollParticipant(event.id, selectedParticipantId);
      setSelectedParticipantId('');
    } catch (err) {
      setEnrollError(err.message);
    }
  };

  return (
    <div>
      <Link to="/eventos" className="btn btn-sm btn-outline-secondary mb-3">
        <i className="bi bi-arrow-left me-1"></i>Volver al listado
      </Link>

      <div className="card shadow-sm border-0 p-4 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
          <span className="badge bg-primary">{event.tipo}</span>
          <span className="badge bg-light text-dark border">{event.modalidad}</span>
        </div>
        <h2 className="fw-bold">{event.titulo}</h2>
        <p className="text-muted">{event.descripcion}</p>

        <div className="row g-3 mt-2 small">
          <div className="col-sm-6 col-md-3">
            <strong>Fecha:</strong> {event.fecha}
          </div>
          <div className="col-sm-6 col-md-3">
            <strong>Hora:</strong> {event.hora}
          </div>
          <div className="col-sm-6 col-md-3">
            <strong>Lugar:</strong> {event.lugar}
          </div>
          <div className="col-sm-6 col-md-3">
            <strong>Ponente:</strong> {event.ponente}
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 p-4">
            <h5 className="fw-bold mb-3">Inscribir Participante</h5>
            {enrollError && (
              <div className="alert alert-danger py-2" role="alert">
                {enrollError}
              </div>
            )}

            <form onSubmit={handleEnroll}>
              <div className="mb-3">
                <label htmlFor="participant-select" className="form-label fw-semibold">
                  Seleccionar participante registrado
                </label>
                <select
                  id="participant-select"
                  className="form-select"
                  value={selectedParticipantId}
                  onChange={(e) => setSelectedParticipantId(e.target.value)}
                >
                  <option value="">-- Elige un participante --</option>
                  {availableParticipants.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombres} ({p.rol} - {p.codigo})
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="btn btn-uni-primary w-100"
                disabled={enrolledList.length >= Number(event.cupoMaximo)}
              >
                <i className="bi bi-check2-circle me-1"></i>Confirmar Inscripción
              </button>
            </form>

            <div className="mt-3 small text-muted">
              ¿El participante aún no figura?{' '}
              <Link to="/participantes">Regístralo aquí</Link>.
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card shadow-sm border-0 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Participantes Inscritos</h5>
              <span className="badge bg-info text-dark">
                {enrolledList.length} / {event.cupoMaximo} cupos
              </span>
            </div>

            {enrolledList.length === 0 ? (
              <p className="text-muted mb-0">
                Aún no hay participantes inscritos en este evento.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Nombre</th>
                      <th>Rol</th>
                      <th>Fecha</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrolledList.map((item) => (
                      <tr key={item.enrollmentId}>
                        <td className="fw-semibold">{item.codigo}</td>
                        <td>
                          <div>{item.nombres}</div>
                          <small className="text-muted">{item.correo}</small>
                        </td>
                        <td>
                          <span className="badge bg-secondary">{item.rol}</span>
                        </td>
                        <td>{item.fechaInscripcion}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            aria-label={`Anular inscripción de ${item.nombres}`}
                            onClick={() => cancelEnrollment(item.enrollmentId)}
                          >
                            <i className="bi bi-x-circle"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;
