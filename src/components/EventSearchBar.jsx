import React from 'react';

const EventSearchBar = ({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedModality,
  onModalityChange,
}) => {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <div className="row g-3 align-items-end">
          <div className="col-md-5">
            <label htmlFor="search-event" className="form-label fw-semibold small text-muted">
              Buscar evento
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                id="search-event"
                type="text"
                className="form-control"
                placeholder="Título, ponente o tema..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-4">
            <label htmlFor="filter-type" className="form-label fw-semibold small text-muted">
              Tipo de evento
            </label>
            <select
              id="filter-type"
              className="form-select"
              value={selectedType}
              onChange={(e) => onTypeChange(e.target.value)}
            >
              <option value="">Todos los tipos</option>
              <option value="Conferencia">Conferencia</option>
              <option value="Taller">Taller</option>
              <option value="Seminario">Seminario</option>
              <option value="Evento Académico">Evento Académico</option>
            </select>
          </div>

          <div className="col-md-3">
            <label htmlFor="filter-modality" className="form-label fw-semibold small text-muted">
              Modalidad
            </label>
            <select
              id="filter-modality"
              className="form-select"
              value={selectedModality}
              onChange={(e) => onModalityChange(e.target.value)}
            >
              <option value="">Todas</option>
              <option value="Presencial">Presencial</option>
              <option value="Virtual">Virtual</option>
              <option value="Híbrido">Híbrido</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventSearchBar;
