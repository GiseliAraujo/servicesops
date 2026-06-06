import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', style, ...props }) => {
  let buttonStyle: React.CSSProperties = {
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: 600,
    borderRadius: 'var(--border-radius)',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
    outline: 'none',
    ...style,
  };

  if (variant === 'primary') {
    buttonStyle = {
      ...buttonStyle,
      backgroundColor: 'var(--primary-color)',
      color: '#ffffff',
    };
  } else if (variant === 'secondary') {
    buttonStyle = {
      ...buttonStyle,
      backgroundColor: 'var(--secondary-color)',
      color: '#ffffff',
    };
  } else if (variant === 'outline') {
    buttonStyle = {
      ...buttonStyle,
      backgroundColor: 'transparent',
      color: 'var(--primary-color)',
      border: '2px solid var(--primary-color)',
      boxShadow: 'none',
    };
  }

  return (
    <button 
      style={buttonStyle}
      onMouseOver={(e) => {
        e.currentTarget.style.filter = 'brightness(1.1)';
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.filter = 'none';
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = 'translateY(1px)';
      }}
      {...props}
    >
      {children}
    </button>
  );
};
export default Button;
