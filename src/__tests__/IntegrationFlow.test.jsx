import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import EventsPage from '../pages/EventsPage';
import EventDetailPage from '../pages/EventDetailPage';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';
import { enrollmentService } from '../services/enrollmentService';

jest.mock('../services/eventService');
jest.mock('../services/participantService');
jest.mock('../services/enrollmentService');

const mockEvents = [
  {
    id: '1',
    titulo: 'Congreso de React',
    tipo: 'Conferencia',
    descripcion: 'Arquitectura frontend escalable',
    fecha: '2026-12-20',
    hora: '09:00',
    lugar: 'Auditorio A',
    modalidad: 'Presencial',
    ponente: 'Dra. Mendoza',
    cupoMaximo: 50,
  },
  {
    id: '2',
    titulo: 'Taller de Pruebas Automatizadas',
    tipo: 'Taller',
    descripcion: 'Jest y React Testing Library',
    fecha: '2026-12-21',
    hora: '14:00',
    lugar: 'Lab 304',
    modalidad: 'Virtual',
    ponente: 'Ing. Quispe',
    cupoMaximo: 20,
  },
];

const mockParticipants = [
  {
    id: '100',
    nombres: 'Carlos Huamán',
    correo: 'chuaman@universidad.edu.pe',
    codigo: 'U2026555',
    rol: 'Estudiante',
    facultad: 'Sistemas',
  },
];

describe('Pruebas de Integración: Gestión de Eventos e Inscripciones', () => {
  beforeEach(() => {
    eventService.getAll.mockResolvedValue(mockEvents);
    participantService.getAll.mockResolvedValue(mockParticipants);
    enrollmentService.getAll.mockResolvedValue([]);
  });

  afterEach(() => jest.clearAllMocks());

  test('carga eventos desde la API y filtra por texto y tipo', async () => {
    render(
      <MemoryRouter initialEntries={['/eventos']}>
        <AppProvider>
          <Routes>
            <Route path="/eventos" element={<EventsPage />} />
          </Routes>
        </AppProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Congreso de React')).toBeInTheDocument();
    expect(screen.getByText('Taller de Pruebas Automatizadas')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/buscar evento/i), {
      target: { value: 'Pruebas' },
    });

    expect(screen.queryByText('Congreso de React')).not.toBeInTheDocument();
    expect(screen.getByText('Taller de Pruebas Automatizadas')).toBeInTheDocument();
  });

  test('permite inscribir un participante en un evento y mostrarlo en la tabla de inscritos', async () => {
    enrollmentService.enroll.mockResolvedValueOnce({
      id: '999',
      eventId: '1',
      participantId: '100',
      fechaInscripcion: '2026-12-13',
    });

    render(
      <MemoryRouter initialEntries={['/eventos/1']}>
        <AppProvider>
          <Routes>
            <Route path="/eventos/:id" element={<EventDetailPage />} />
          </Routes>
        </AppProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Congreso de React')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/seleccionar participante registrado/i), {
      target: { value: '100' },
    });
    fireEvent.click(screen.getByRole('button', { name: /confirmar inscripción/i }));

    await waitFor(() => {
      expect(enrollmentService.enroll).toHaveBeenCalledWith({
        eventId: '1',
        participantId: '100',
      });
    });

    expect(await screen.findByText('Carlos Huamán')).toBeInTheDocument();
  });
});
