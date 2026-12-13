import React, { useState } from 'react';

const initialParticipant = {
  nombres: '',
  correo: '',
  codigo: '',
  rol: 'Estudiante',
  facultad: '',
};

const ParticipantForm = ({ onSubmit }) => {
  const [form, setForm] = useState(initialParticipant);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombres.trim() || !form.correo.trim() || !form.codigo.trim()) {
      setError('Nombres, correo institucional y código son obligatorios.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onSubmit(form);
      setForm(initialParticipant);
    } catch (err) {
      setError(err.message || 'No se pudo registrar al participante.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card shadow-sm border-0 p-4">
      <h5 className="fw-bold mb-3">Registrar Participante</h5>

      {error && (
        <div className="alert alert-danger py-2" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label htmlFor="nombres" className="form-label fw-semibold">
          Nombres y apellidos *
        </label>
        <input
          id="nombres"
          name="nombres"
          type="text"
          className="form-control"
          value={form.nombres}
          onChange={handleChange}
          placeholder="Ej. María Elena Rojas"
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="correo" className="form-label fw-semibold">
          Correo institucional *
        </label>
        <input
          id="correo"
          name="correo"
          type="email"
          className="form-control"
          value={form.correo}
          onChange={handleChange}
          placeholder="usuario@universidad.edu.pe"
          required
        />
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label htmlFor="codigo" className="form-label fw-semibold">
            Código universitario *
          </label>
          <input
            id="codigo"
            name="codigo"
            type="text"
            className="form-control"
            value={form.codigo}
            onChange={handleChange}
            placeholder="U20260001"
            required
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="rol" className="form-label fw-semibold">
            Rol
          </label>
          <select
            id="rol"
            name="rol"
            className="form-select"
            value={form.rol}
            onChange={handleChange}
          >
            <option value="Estudiante">Estudiante</option>
            <option value="Docente">Docente</option>
          </select>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="facultad" className="form-label fw-semibold">
          Facultad / Escuela
        </label>
        <input
          id="facultad"
          name="facultad"
          type="text"
          className="form-control"
          value={form.facultad}
          onChange={handleChange}
          placeholder="Ej. Ingeniería de Sistemas"
        />
      </div>

      <button type="submit" className="btn btn-uni-primary w-100" disabled={submitting}>
        {submitting ? 'Registrando...' : 'Registrar Participante'}
      </button>
    </form>
  );
};

export default ParticipantForm;
