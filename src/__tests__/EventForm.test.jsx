import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import EventForm from '../components/EventForm';

describe('Componente EventForm', () => {
  test('muestra error de validación si faltan campos obligatorios', () => {
    const handleSubmit = jest.fn();
    render(<EventForm onSubmit={handleSubmit} />);

    fireEvent.click(screen.getByRole('button', { name: /registrar evento/i }));

    expect(
      screen.getByText(/completa todos los campos obligatorios/i)
    ).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  test('envía los datos correctamente al completar el formulario', async () => {
    const handleSubmit = jest.fn().mockResolvedValueOnce({});
    render(<EventForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText(/título del evento/i), {
      target: { value: 'Taller de Testing Frontend' },
    });
    fireEvent.change(screen.getByLabelText(/fecha/i), {
      target: { value: '2026-12-29' },
    });
    fireEvent.change(screen.getByLabelText(/lugar/i), {
      target: { value: 'Lab 201' },
    });
    fireEvent.change(screen.getByLabelText(/ponente/i), {
      target: { value: 'Ing. Sofía Castro' },
    });

    fireEvent.click(screen.getByRole('button', { name: /registrar evento/i }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          titulo: 'Taller de Testing Frontend',
          fecha: '2026-12-29',
          lugar: 'Lab 201',
          ponente: 'Ing. Sofía Castro',
        })
      );
    });
  });
});
