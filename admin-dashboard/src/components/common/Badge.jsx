import React from "react";
import { cn } from "../../utils/cn";

const Badge = React.forwardRef(
  ({ 
    className, 
    variant = "default", 
    size = "md", 
    children, 
    ...props 
  }, ref) => {
    const baseClasses = "inline-flex items-center font-medium rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
      default: "bg-gray-100 text-gray-800 hover:bg-gray-200",
      primary: "bg-primary text-white hover:opacity-90",
      success: "bg-green-100 text-green-800 hover:bg-green-200",
      warning: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
      danger: "bg-red-100 text-red-800 hover:bg-red-200",
      info: "bg-blue-100 text-blue-800 hover:bg-blue-200",
      secondary: "bg-gray-100 text-gray-600 hover:bg-gray-200",
    };

    const sizes = {
      sm: "px-2 py-1 text-xs",
      md: "px-2.5 py-1.5 text-sm",
      lg: "px-3 py-2 text-base",
    };

    return (
      <span
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
