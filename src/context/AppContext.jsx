import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';
import { enrollmentService } from '../services/enrollmentService';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const showFeedback = useCallback((type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 4500);
  }, []);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [eventsData, participantsData, enrollmentsData] = await Promise.all([
        eventService.getAll(),
        participantService.getAll(),
        enrollmentService.getAll(),
      ]);
      setEvents(eventsData);
      setParticipants(participantsData);
      setEnrollments(enrollmentsData);
    } catch (err) {
      setError(err.message || 'No se pudo cargar la información del servidor.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // CRUD Eventos
  const createEvent = async (eventData) => {
    const created = await eventService.create(eventData);
    setEvents((prev) => [...prev, created]);
    showFeedback('success', `Evento "${created.titulo}" registrado correctamente.`);
    return created;
  };

  const updateEvent = async (id, eventData) => {
    const updated = await eventService.update(id, eventData);
    setEvents((prev) => prev.map((ev) => (String(ev.id) === String(id) ? updated : ev)));
    showFeedback('success', `Evento "${updated.titulo}" actualizado correctamente.`);
    return updated;
  };

  const deleteEvent = async (id) => {
    await eventService.remove(id);
    setEvents((prev) => prev.filter((ev) => String(ev.id) !== String(id)));
    setEnrollments((prev) => prev.filter((enr) => String(enr.eventId) !== String(id)));
    showFeedback('warning', 'Evento eliminado correctamente.');
  };

  // Gestión de Participantes
  const createParticipant = async (participantData) => {
    const duplicate = participants.some(
      (p) =>
        p.correo.toLowerCase() === participantData.correo.toLowerCase() ||
        p.codigo.toLowerCase() === participantData.codigo.toLowerCase()
    );
    if (duplicate) {
      throw new Error('Ya existe un participante registrado con ese correo o código.');
    }
    const created = await participantService.create(participantData);
    setParticipants((prev) => [...prev, created]);
    showFeedback('success', `Participante "${created.nombres}" registrado correctamente.`);
    return created;
  };

  // Inscripciones
  const enrollParticipant = async (eventId, participantId) => {
    const event = events.find((e) => String(e.id) === String(eventId));
    const currentEnrolled = enrollments.filter((enr) => String(enr.eventId) === String(eventId));

    const alreadyEnrolled = currentEnrolled.some(
      (enr) => String(enr.participantId) === String(participantId)
    );
    if (alreadyEnrolled) {
      throw new Error('El participante ya se encuentra inscrito en este evento.');
    }
    if (event && currentEnrolled.length >= Number(event.cupoMaximo)) {
      throw new Error('El evento ha alcanzado su cupo máximo de participantes.');
    }

    const created = await enrollmentService.enroll({ eventId, participantId });
    setEnrollments((prev) => [...prev, created]);
    showFeedback('success', 'Inscripción realizada con éxito.');
    return created;
  };

  const cancelEnrollment = async (enrollmentId) => {
    await enrollmentService.cancel(enrollmentId);
    setEnrollments((prev) => prev.filter((enr) => String(enr.id) !== String(enrollmentId)));
    showFeedback('info', 'Inscripción cancelada.');
  };

  const getEnrolledParticipantsByEvent = (eventId) => {
    const eventEnrollments = enrollments.filter((enr) => String(enr.eventId) === String(eventId));
    return eventEnrollments
      .map((enr) => {
        const participant = participants.find(
          (p) => String(p.id) === String(enr.participantId)
        );
        return participant
          ? { ...participant, enrollmentId: enr.id, fechaInscripcion: enr.fechaInscripcion }
          : null;
      })
      .filter(Boolean);
  };

  return (
    <AppContext.Provider
      value={{
        events,
        participants,
        enrollments,
        loading,
        error,
        feedback,
        setFeedback,
        loadAllData,
        createEvent,
        updateEvent,
        deleteEvent,
        createParticipant,
        enrollParticipant,
        cancelEnrollment,
        getEnrolledParticipantsByEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext debe usarse dentro de un AppProvider');
  }
  return ctx;
};
