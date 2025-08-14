import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-surface rounded-lg p-6 shadow-card border border-primary/20 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;