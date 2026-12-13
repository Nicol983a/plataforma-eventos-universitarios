import api from './api';

export const participantService = {
  getAll: async () => {
    const response = await api.get('/participants');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/participants/${id}`);
    return response.data;
  },

  create: async (participantData) => {
    const response = await api.post('/participants', participantData);
    return response.data;
  },

  remove: async (id) => {
    await api.delete(`/participants/${id}`);
    return id;
  },
};
