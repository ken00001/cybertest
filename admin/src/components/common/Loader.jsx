import React from "react";
import { cn } from "../../utils/cn";

const Loader = ({
  size = "md",
  variant = "spinner",
  className,
  text,
  overlay = false,
}) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  const spinnerClasses = cn(
    "animate-spin rounded-full border-2 border-gray-300 border-t-primary",
    sizeClasses[size],
    className
  );

  const dotsClasses = cn(
    "flex space-x-1",
    size === "sm" ? "space-x-0.5" : size === "lg" ? "space-x-2" : "space-x-1"
  );

  const dotSize = {
    sm: "h-1 w-1",
    md: "h-2 w-2",
    lg: "h-3 w-3",
    xl: "h-4 w-4",
  };

  const renderSpinner = () => <div className={spinnerClasses} />;

  const renderDots = () => (
    <div className={dotsClasses}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn("bg-primary rounded-full animate-pulse", dotSize[size])}
          style={{
            animationDelay: `${i * 0.2}s`,
            animationDuration: "1s",
          }}
        />
      ))}
    </div>
  );

  const renderPulse = () => (
    <div
      className={cn("bg-primary rounded-full animate-pulse", sizeClasses[size])}
    />
  );

  const renderLoader = () => {
    switch (variant) {
      case "dots":
        return renderDots();
      case "pulse":
        return renderPulse();
      case "spinner":
      default:
        return renderSpinner();
    }
  };

  const content = (
    <div className="flex flex-col items-center justify-center space-y-2">
      {renderLoader()}
      {text && (
        <p
          className={cn(
            "text-gray-600 font-medium",
            size === "sm" ? "text-xs" : size === "lg" ? "text-lg" : "text-sm"
          )}
        >
          {text}
        </p>
      )}
    </div>
  );

  if (overlay) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 shadow-xl">{content}</div>
      </div>
    );
  }

  return content;
};

// Full screen loader
export const FullScreenLoader = ({
  text = "Loading...",
  variant = "spinner",
}) => (
  <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
    <Loader size="lg" variant={variant} text={text} />
  </div>
);

// Inline loader
export const InlineLoader = ({ text, size = "sm", variant = "spinner" }) => (
  <div className="flex items-center justify-center py-4">
    <Loader size={size} variant={variant} text={text} />
  </div>
);

// Button loader
export const ButtonLoader = ({ size = "sm" }) => (
  <Loader size={size} variant="spinner" />
);

export { Loader };
