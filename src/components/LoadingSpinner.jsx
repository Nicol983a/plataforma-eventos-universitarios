import React from 'react';

const LoadingSpinner = ({ label = 'Cargando información...' }) => (
  <div className="text-center py-5" role="status" aria-live="polite">
    <div className="spinner-border text-primary" aria-hidden="true"></div>
    <p className="mt-2 text-muted mb-0">{label}</p>
  </div>
);

export default LoadingSpinner;
