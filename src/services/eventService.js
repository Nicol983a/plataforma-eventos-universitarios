import api from './api';

export const eventService = {
  getAll: async (params = {}) => {
    const response = await api.get('/events', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/events/${id}`);
    return response.data;
  },

  create: async (eventData) => {
    const payload = {
      ...eventData,
      cupoMaximo: Number(eventData.cupoMaximo),
      estado: eventData.estado || 'Activo',
    };
    const response = await api.post('/events', payload);
    return response.data;
  },

  update: async (id, eventData) => {
    const payload = {
      ...eventData,
      cupoMaximo: Number(eventData.cupoMaximo),
    };
    const response = await api.put(`/events/${id}`, payload);
    return response.data;
  },

  remove: async (id) => {
    await api.delete(`/events/${id}`);
    return id;
  },
};
