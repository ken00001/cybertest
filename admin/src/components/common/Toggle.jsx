import React from 'react';
import { cn } from '../../utils/cn';

const Toggle = React.forwardRef(({
  className,
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  ...props
}, ref) => {
  const sizeClasses = {
    sm: 'h-4 w-7',
    md: 'h-5 w-9',
    lg: 'h-6 w-11'
  };

  const thumbSizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  const thumbPositionClasses = {
    sm: checked ? 'translate-x-3' : 'translate-x-0',
    md: checked ? 'translate-x-4' : 'translate-x-0',
    lg: checked ? 'translate-x-5' : 'translate-x-0'
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-primary' : 'bg-gray-200',
        sizeClasses[size],
        className
      )}
      onClick={() => !disabled && onChange?.(!checked)}
      ref={ref}
      {...props}
    >
      <span
        className={cn(
          'pointer-events-none inline-block rounded-full bg-white shadow transform ring-0 transition-transform',
          thumbSizeClasses[size],
          thumbPositionClasses[size]
        )}
      />
    </button>
  );
});

Toggle.displayName = 'Toggle';

export { Toggle };
