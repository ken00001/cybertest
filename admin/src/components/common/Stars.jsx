import React from "react";
import { Star } from "lucide-react";

export const Stars = ({
  value = 0,
  max = 6,
  size = "md",
  showValue = true,
  className = "",
  color = "yellow", // New prop for color coding
}) => {
  // Helper function to format rating with max 2 decimal places
  const formatRating = (rating) => {
    const rounded = Math.round(rating * 100) / 100;
    return rounded % 1 === 0
      ? rounded.toString()
      : rounded.toFixed(2).replace(/\.?0+$/, "");
  };
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
    xl: "h-6 w-6",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const colorClasses = {
    yellow: "text-yellow-400 fill-current",
    green: "text-green-500 fill-current",
    orange: "text-orange-500 fill-current",
    red: "text-red-500 fill-current",
    gray: "text-gray-300",
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className="flex">
        {Array.from({ length: max }, (_, index) => {
          const starNumber = index + 1;
          const isFilled = starNumber <= value;

          return (
            <Star
              key={starNumber}
              className={`${sizeClasses[size]} ${
                isFilled
                  ? colorClasses[color] || colorClasses.yellow
                  : colorClasses.gray
              }`}
            />
          );
        })}
      </div>
      {showValue && (
        <span
          className={`ml-2 font-semibold text-gray-900 ${textSizeClasses[size]}`}
        >
          {formatRating(value)}/{max}
        </span>
      )}
    </div>
  );
};
