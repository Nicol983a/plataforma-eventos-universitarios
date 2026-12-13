# Plataforma Web de Gestión de Eventos Universitarios (UniEventos)

Aplicación web frontend desarrollada en **React** para la gestión integral de eventos académicos universitarios (conferencias, talleres y seminarios), registro de participantes e inscripciones, conectada a una API REST mediante **Axios** y validada con pruebas unitarias, de integración (**Jest + React Testing Library**) y funcionales (**Cypress**).

## Funcionalidades Implementadas
- **Gestión de Eventos:** Registrar, visualizar, buscar/filtrar (por texto, tipo y modalidad), actualizar y eliminar eventos.
- **Gestión de Participantes:** Registrar estudiantes y docentes, filtrar directorio por rol, inscribir participantes en eventos (con control de cupo y duplicados) y consultar/anular inscritos.

## Stack Tecnológico
- React 18 + React Router DOM 6
- Axios (integración REST)
- Bootstrap 5 + Bootstrap Icons (UX/UI responsiva)
- Jest + React Testing Library (pruebas unitarias, componentes e integración)
- Cypress (pruebas funcionales E2E)
- JSON Server (API REST local para demostración inmediata)

## Instalación y Ejecución Local

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar la API REST local (Terminal 1):
```bash
npm run api
```
La API quedará disponible en `http://localhost:4000` (`/events`, `/participants`, `/enrollments`).

3. Iniciar la aplicación React (Terminal 2):
```bash
npm start
```
Abrir `http://localhost:3000` en el navegador.

## Ejecución de Pruebas
- Pruebas unitarias, de componentes e integración:
```bash
npm test
```
- Reporte de cobertura:
```bash
npm run test:coverage
```
- Pruebas funcionales E2E con Cypress (con la API y frontend encendidos):
```bash
npm run cypress:open
```

## Autor
- **Estudiante:** Daily Nicol Arias Zárate
- **Carrera:** Ingeniería de Sistemas e Informática (4to ciclo)
