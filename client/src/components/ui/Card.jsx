import React from 'react';

/**
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]
 * @param {() => void} [props.onClick]
 * @param {'sm' | 'md' | 'lg'} [props.padding]
 */
const Card = ({
  children,
  className = '',
  onClick,
  padding = 'md',
}) => {
  const baseClasses = `
    rounded-2xl
    bg-gradient-to-r from-[#DEDEDE] to-[#F2F2F200] bg-[#FAFAFA] 
    transition-all duration-200 ease-in-out
    cursor-pointer
    select-none
    shadow-[5px_5px_10px_rgba(0,0,0,0.25),-5px_-5px_10px_rgba(255,255,255,0.9)]
  `;

  const paddingClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  const interactiveClasses = onClick ? 'hover:scale-[1.02] active:scale-[0.98]' : '';

  return (
    <div
      className={`
        ${baseClasses}
        ${paddingClasses[padding]}
        ${interactiveClasses}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;