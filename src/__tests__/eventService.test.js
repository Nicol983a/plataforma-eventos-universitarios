import api from '../services/api';
import { eventService } from '../services/eventService';

jest.mock('../services/api');

describe('Servicio REST eventService (Axios)', () => {
  afterEach(() => jest.clearAllMocks());

  test('getAll obtiene el listado de eventos desde GET /events', async () => {
    const fakeEvents = [{ id: '1', titulo: 'Conferencia Cloud' }];
    api.get.mockResolvedValueOnce({ data: fakeEvents });

    const result = await eventService.getAll();

    expect(api.get).toHaveBeenCalledWith('/events', { params: {} });
    expect(result).toEqual(fakeEvents);
  });

  test('create envía POST /events con cupoMaximo convertido a número', async () => {
    const input = { titulo: 'Taller UX', cupoMaximo: '30' };
    api.post.mockResolvedValueOnce({ data: { id: '2', ...input, cupoMaximo: 30, estado: 'Activo' } });

    const created = await eventService.create(input);

    expect(api.post).toHaveBeenCalledWith('/events', {
      titulo: 'Taller UX',
      cupoMaximo: 30,
      estado: 'Activo',
    });
    expect(created.id).toBe('2');
  });

  test('remove ejecuta DELETE /events/:id', async () => {
    api.delete.mockResolvedValueOnce({});
    const deletedId = await eventService.remove('5');

    expect(api.delete).toHaveBeenCalledWith('/events/5');
    expect(deletedId).toBe('5');
  });
});
