import React from 'react';

const AlertBanner = ({ type = 'info', message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className={`alert alert-${type} alert-dismissible fade show d-flex align-items-center`}
      role="alert"
    >
      <div className="flex-grow-1">{message}</div>
      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Cerrar notificación"
          onClick={onClose}
        />
      )}
    </div>
  );
};

export default AlertBanner;
