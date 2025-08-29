import React from 'react';

export const GoBackSvg: React.FC = () => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={24}
      height={24}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='text-gray-700 hover:text-primary transition-colors duration-200'
    >
      <path d='M19 12H5' />
      <path d='M12 19l-7-7 7-7' />
    </svg>
  );
};
