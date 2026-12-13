import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ParticipantForm from '../components/ParticipantForm';

describe('Componente ParticipantForm', () => {
  test('valida formato de correo electrónico', () => {
    const onSubmit = jest.fn();
    render(<ParticipantForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText(/nombres y apellidos/i), {
      target: { value: 'Luis Gómez' },
    });
    fireEvent.change(screen.getByLabelText(/correo institucional/i), {
      target: { value: 'correo-invalido' },
    });
    fireEvent.change(screen.getByLabelText(/código universitario/i), {
      target: { value: 'U2026999' },
    });

    fireEvent.click(screen.getByRole('button', { name: /registrar participante/i }));

    expect(screen.getByText(/correo electrónico válido/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('registra un participante válido', async () => {
    const onSubmit = jest.fn().mockResolvedValueOnce({});
    render(<ParticipantForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText(/nombres y apellidos/i), {
      target: { value: 'Elena Vargas' },
    });
    fireEvent.change(screen.getByLabelText(/correo institucional/i), {
      target: { value: 'evargas@universidad.edu.pe' },
    });
    fireEvent.change(screen.getByLabelText(/código universitario/i), {
      target: { value: 'U20261234' },
    });

    fireEvent.click(screen.getByRole('button', { name: /registrar participante/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          nombres: 'Elena Vargas',
          correo: 'evargas@universidad.edu.pe',
          codigo: 'U20261234',
        })
      );
    });
  });
});
