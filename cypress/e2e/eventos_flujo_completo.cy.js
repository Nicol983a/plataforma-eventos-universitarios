describe('Flujo Funcional End-to-End: Plataforma de Eventos Universitarios', () => {
  it('Permite crear un evento, buscarlo, registrar un participante e inscribirlo', () => {
    cy.visit('/eventos');

    // 1. Registrar evento
    cy.contains('button', 'Nuevo Evento').click();
    cy.get('#titulo').type('Seminario E2E de Arquitectura Web');
    cy.get('#tipo').select('Seminario');
    cy.get('#descripcion').type('Prueba funcional automatizada con Cypress.');
    cy.get('#fecha').type('2026-12-30');
    cy.get('#hora').type('17:00');
    cy.get('#lugar').type('Auditorio Principal');
    cy.get('#ponente').type('Mg. Andrea León');
    cy.get('#cupoMaximo').clear().type('60');
    cy.contains('button', 'Registrar Evento').click();

    // 2. Buscar evento
    cy.get('#search-event').type('Arquitectura Web');
    cy.contains('Seminario E2E de Arquitectura Web').should('be.visible');

    // 3. Ir al detalle y verificar inscripción
    cy.contains('Ver e Inscribir').first().click();
    cy.get('#participant-select').select(1);
    cy.contains('button', 'Confirmar Inscripción').click();
    cy.contains('Inscripción realizada con éxito').should('be.visible');
  });
});
