import React from 'react';

export const FieldError: React.FC<{ id?: string; message?: string }> = ({ id, message }) => {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-xs font-medium text-error mt-1">
      {message}
    </p>
  );
};
