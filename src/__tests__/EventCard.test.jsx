import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EventCard from '../components/EventCard';

const mockEvent = {
  id: '10',
  titulo: 'Seminario de Inteligencia Artificial',
  tipo: 'Seminario',
  descripcion: 'Aplicaciones académicas de IA generativa.',
  fecha: '2026-12-25',
  hora: '10:00',
  lugar: 'Auditorio B',
  modalidad: 'Presencial',
  ponente: 'Dr. Roberto Silva',
  cupoMaximo: 40,
};

describe('Componente EventCard', () => {
  test('renderiza correctamente título, ponente, modalidad y cupos', () => {
    render(
      <MemoryRouter>
        <EventCard event={mockEvent} enrolledCount={10} />
      </MemoryRouter>
    );

    expect(screen.getByText('Seminario de Inteligencia Artificial')).toBeInTheDocument();
    expect(screen.getByText('Dr. Roberto Silva')).toBeInTheDocument();
    expect(screen.getByText('Inscritos: 10 / 40')).toBeInTheDocument();
    expect(screen.getByText('25% ocupado')).toBeInTheDocument();
  });

  test('muestra alerta de cupo lleno cuando los inscritos alcanzan el máximo', () => {
    render(
      <MemoryRouter>
        <EventCard event={mockEvent} enrolledCount={40} />
      </MemoryRouter>
    );

    expect(screen.getByText('Cupo lleno')).toBeInTheDocument();
  });

  test('dispara callbacks onEdit y onDelete al hacer clic en los botones', () => {
    const onEdit = jest.fn();
    const onDelete = jest.fn();

    render(
      <MemoryRouter>
        <EventCard event={mockEvent} enrolledCount={5} onEdit={onEdit} onDelete={onDelete} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByLabelText('Editar Seminario de Inteligencia Artificial'));
    expect(onEdit).toHaveBeenCalledWith(mockEvent);

    fireEvent.click(screen.getByLabelText('Eliminar Seminario de Inteligencia Artificial'));
    expect(onDelete).toHaveBeenCalledWith('10');
  });
});
