import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'default',
  disabled = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-250 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary/90 text-white shadow-card',
    secondary: 'bg-surface hover:bg-surface/80 text-text border border-primary/30',
    accent: 'bg-accent hover:bg-accent/90 text-bg shadow-card',
    destructive: 'bg-red-500 hover:bg-red-600 text-white shadow-card',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
    ghost: 'text-primary hover:bg-primary/10'
  };
  
  const sizes = {
    sm: 'py-2 px-4 text-sm',
    default: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg'
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;