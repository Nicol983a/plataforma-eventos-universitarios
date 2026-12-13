import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import EventSearchBar from '../components/EventSearchBar';
import EventForm from '../components/EventForm';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

const EventsPage = () => {
  const {
    events,
    loading,
    createEvent,
    updateEvent,
    deleteEvent,
    getEnrolledParticipantsByEvent,
  } = useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedModality, setSelectedModality] = useState('');

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const term = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !term ||
        ev.titulo.toLowerCase().includes(term) ||
        ev.descripcion.toLowerCase().includes(term) ||
        ev.ponente.toLowerCase().includes(term);

      const matchesType = !selectedType || ev.tipo === selectedType;
      const matchesModality = !selectedModality || ev.modalidad === selectedModality;

      return matchesSearch && matchesType && matchesModality;
    });
  }, [events, searchTerm, selectedType, selectedModality]);

  const handleSave = async (formData) => {
    if (editingEvent) {
      await updateEvent(editingEvent.id, formData);
      setEditingEvent(null);
    } else {
      await createEvent(formData);
    }
    setShowForm(false);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    await deleteEvent(id);
  };

  const handleCancel = () => {
    setEditingEvent(null);
    setShowForm(false);
  };

  if (loading) return <LoadingSpinner label="Cargando eventos académicos..." />;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Gestión de Eventos Académicos</h2>
          <p className="text-muted mb-0">
            Registra, busca, actualiza o elimina conferencias, talleres y seminarios.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-uni-primary"
          onClick={() => {
            setEditingEvent(null);
            setShowForm((prev) => !prev);
          }}
        >
          <i className={`bi ${showForm ? 'bi-x-lg' : 'bi-plus-lg'} me-1`}></i>
          {showForm ? 'Cerrar formulario' : 'Nuevo Evento'}
        </button>
      </div>

      {showForm && (
        <EventForm
          initialData={editingEvent}
          onSubmit={handleSave}
          onCancel={handleCancel}
        />
      )}

      <EventSearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedModality={selectedModality}
        onModalityChange={setSelectedModality}
      />

      {filteredEvents.length === 0 ? (
        <div className="text-center bg-white rounded-3 p-5 border">
          <i className="bi bi-calendar-x fs-1 text-muted"></i>
          <h5 className="mt-3">No se encontraron eventos</h5>
          <p className="text-muted mb-0">
            Prueba cambiando los filtros de búsqueda o registra un nuevo evento.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {filteredEvents.map((event) => (
            <div className="col-md-6 col-lg-4" key={event.id}>
              <EventCard
                event={event}
                enrolledCount={getEnrolledParticipantsByEvent(event.id).length}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsPage;
