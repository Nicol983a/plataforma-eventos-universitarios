import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ParticipantForm from '../components/ParticipantForm';
import LoadingSpinner from '../components/LoadingSpinner';

const ParticipantsPage = () => {
  const { participants, enrollments, loading, createParticipant } = useAppContext();
  const [roleFilter, setRoleFilter] = useState('');

  if (loading) return <LoadingSpinner label="Cargando participantes..." />;

  const filtered = participants.filter((p) => !roleFilter || p.rol === roleFilter);

  const countEvents = (participantId) =>
    enrollments.filter((enr) => String(enr.participantId) === String(participantId)).length;

  return (
    <div>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Gestión de Participantes</h2>
        <p className="text-muted mb-0">
          Registra estudiantes y docentes para inscribirlos en los eventos académicos.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <ParticipantForm onSubmit={createParticipant} />
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm border-0 p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h5 className="fw-bold mb-0">Directorio de Participantes ({filtered.length})</h5>
              <select
                aria-label="Filtrar por rol"
                className="form-select form-select-sm w-auto"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="">Todos los roles</option>
                <option value="Estudiante">Estudiantes</option>
                <option value="Docente">Docentes</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <p className="text-muted mb-0">No hay participantes registrados.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Participante</th>
                      <th>Rol</th>
                      <th>Facultad</th>
                      <th className="text-center">Eventos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr key={p.id}>
                        <td className="fw-semibold">{p.codigo}</td>
                        <td>
                          <div>{p.nombres}</div>
                          <small className="text-muted">{p.correo}</small>
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              p.rol === 'Docente' ? 'bg-primary' : 'bg-success'
                            }`}
                          >
                            {p.rol}
                          </span>
                        </td>
                        <td>{p.facultad || '—'}</td>
                        <td className="text-center">
                          <span className="badge rounded-pill bg-light text-dark border">
                            {countEvents(p.id)}
                          </span>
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

export default ParticipantsPage;
