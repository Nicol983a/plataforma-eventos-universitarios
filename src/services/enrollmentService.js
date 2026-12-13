import api from './api';

export const enrollmentService = {
  getAll: async () => {
    const response = await api.get('/enrollments');
    return response.data;
  },

  getByEvent: async (eventId) => {
    const response = await api.get('/enrollments', {
      params: { eventId: String(eventId) },
    });
    return response.data;
  },

  enroll: async ({ eventId, participantId }) => {
    const payload = {
      eventId: String(eventId),
      participantId: String(participantId),
      fechaInscripcion: new Date().toISOString().split('T')[0],
    };
    const response = await api.post('/enrollments', payload);
    return response.data;
  },

  cancel: async (enrollmentId) => {
    await api.delete(`/enrollments/${enrollmentId}`);
    return enrollmentId;
  },
};
