import React, { useState, useEffect } from 'react';

const initialState = {
  titulo: '',
  tipo: 'Conferencia',
  descripcion: '',
  fecha: '',
  hora: '09:00',
  lugar: '',
  modalidad: 'Presencial',
  ponente: '',
  cupoMaximo: 50,
  estado: 'Activo',
};

const EventForm = ({ initialData = null, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initialState);
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({ ...initialState, ...initialData });
    } else {
      setForm(initialState);
    }
    setValidationError('');
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.fecha || !form.lugar.trim() || !form.ponente.trim()) {
      setValidationError('Por favor, completa todos los campos obligatorios.');
      return;
    }
    if (Number(form.cupoMaximo) < 1) {
      setValidationError('El cupo máximo debe ser al menos 1.');
      return;
    }

    setValidationError('');
    setSubmitting(true);
    try {
      await onSubmit(form);
      if (!initialData) {
        setForm(initialState);
      }
    } catch (err) {
      setValidationError(err.message || 'Ocurrió un error al guardar el evento.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card shadow-sm border-0 p-4 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">
          {initialData ? 'Actualizar Evento Académico' : 'Registrar Nuevo Evento'}
        </h5>
        {onCancel && (
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>

      {validationError && (
        <div className="alert alert-danger py-2" role="alert">
          {validationError}
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-8">
          <label htmlFor="titulo" className="form-label fw-semibold">
            Título del evento *
          </label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            className="form-control"
            value={form.titulo}
            onChange={handleChange}
            placeholder="Ej. Taller de Desarrollo Web con React"
            required
          />
        </div>

        <div className="col-md-4">
          <label htmlFor="tipo" className="form-label fw-semibold">
            Tipo *
          </label>
          <select
            id="tipo"
            name="tipo"
            className="form-select"
            value={form.tipo}
            onChange={handleChange}
          >
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
            <option value="Evento Académico">Evento Académico</option>
          </select>
        </div>

        <div className="col-12">
          <label htmlFor="descripcion" className="form-label fw-semibold">
            Descripción
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            rows="2"
            className="form-control"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Detalle de objetivos, temas y público dirigido..."
          />
        </div>

        <div className="col-md-3">
          <label htmlFor="fecha" className="form-label fw-semibold">
            Fecha *
          </label>
          <input
            id="fecha"
            name="fecha"
            type="date"
            className="form-control"
            value={form.fecha}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-3">
          <label htmlFor="hora" className="form-label fw-semibold">
            Hora *
          </label>
          <input
            id="hora"
            name="hora"
            type="time"
            className="form-control"
            value={form.hora}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-3">
          <label htmlFor="modalidad" className="form-label fw-semibold">
            Modalidad
          </label>
          <select
            id="modalidad"
            name="modalidad"
            className="form-select"
            value={form.modalidad}
            onChange={handleChange}
          >
            <option value="Presencial">Presencial</option>
            <option value="Virtual">Virtual</option>
            <option value="Híbrido">Híbrido</option>
          </select>
        </div>

        <div className="col-md-3">
          <label htmlFor="cupoMaximo" className="form-label fw-semibold">
            Cupo máximo *
          </label>
          <input
            id="cupoMaximo"
            name="cupoMaximo"
            type="number"
            min="1"
            className="form-control"
            value={form.cupoMaximo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="lugar" className="form-label fw-semibold">
            Lugar / Enlace *
          </label>
          <input
            id="lugar"
            name="lugar"
            type="text"
            className="form-control"
            value={form.lugar}
            onChange={handleChange}
            placeholder="Ej. Auditorio Central o Zoom"
            required
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="ponente" className="form-label fw-semibold">
            Ponente / Responsable *
          </label>
          <input
            id="ponente"
            name="ponente"
            type="text"
            className="form-control"
            value={form.ponente}
            onChange={handleChange}
            placeholder="Ej. Dr. Juan Pérez"
            required
          />
        </div>
      </div>

      <div className="mt-4 d-flex justify-content-end gap-2">
        <button type="submit" className="btn btn-uni-primary px-4" disabled={submitting}>
          {submitting
            ? 'Guardando...'
            : initialData
            ? 'Guardar Cambios'
            : 'Registrar Evento'}
        </button>
      </div>
    </form>
  );
};

export default EventForm;
