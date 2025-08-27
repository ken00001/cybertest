import React from 'react';

interface ButtonProps {
  title: string;
  onClick?: () => void;
  variant?: 'fill' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
  title,
  onClick,
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  style,
  type = 'button',
}) => {
  const baseClasses = `
    rounded-full
    text-center font-medium uppercase tracking-wide
    transition-all duration-200 ease-in-out
    user-select-none cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2 focus:ring-offset-2
  `;

  const sizeClasses = {
    sm: 'h-10 px-4 py-2 text-sm',
    md: 'h-14 px-6 py-2 text-lg',
    lg: 'h-16 px-8 py-3 text-xl'
  };

  const widthClass = fullWidth ? 'w-full' : 'w-auto';

  const variantClasses = {
    fill: `
      bg-primary text-white
      shadow-[2px_2px_4px_rgba(0,0,0,0.25),-2px_-2px_4px_rgba(255,255,255,0.9)]
      focus:ring-primary
    `,
    outline: `
      bg-gradient-to-br from-[#DEDEDE] to-[#F2F2F200] bg-[#FAFAFA] text-primary
      shadow-[2px_2px_4px_rgba(0,0,0,0.25),-2px_-2px_4px_rgba(255,255,255,0.9)]
      focus:ring-primary
    `
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${widthClass} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      style={style}
    >
      {title}
    </button>
  );
};

export default Button;
