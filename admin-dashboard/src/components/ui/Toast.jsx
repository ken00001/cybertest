import React, { useState, useEffect } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "../../utils/cn";

const Toast = ({
  id,
  type = "info",
  title,
  message,
  duration = 5000,
  position = "top-right",
  onClose,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose?.(id);
    }, 300);
  };

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const colors = {
    success: {
      bg: "bg-green-50",
      border: "border-green-200",
      icon: "text-green-400",
      title: "text-green-800",
      message: "text-green-700",
    },
    error: {
      bg: "bg-red-50",
      border: "border-red-200",
      icon: "text-red-400",
      title: "text-red-800",
      message: "text-red-700",
    },
    warning: {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      icon: "text-yellow-400",
      title: "text-yellow-800",
      message: "text-yellow-700",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      icon: "text-blue-400",
      title: "text-blue-800",
      message: "text-blue-700",
    },
  };

  const positions = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-center": "top-4 left-1/2 transform -translate-x-1/2",
    "bottom-center": "bottom-4 left-1/2 transform -translate-x-1/2",
  };

  const Icon = icons[type];
  const colorClasses = colors[type];

  return (
    <div
      className={cn(
        "max-w-sm w-full mb-2",
        "transform transition-all duration-300 ease-in-out",
        isVisible && !isLeaving
          ? "translate-y-0 opacity-100"
          : "translate-y-2 opacity-0",
        className
      )}
    >
      <div
        className={cn(
          "rounded-lg border p-4 shadow-lg backdrop-blur-sm",
          colorClasses.bg,
          colorClasses.border,
          "relative overflow-hidden"
        )}
      >
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Icon className={cn("h-5 w-5", colorClasses.icon)} />
          </div>
          <div className="ml-3 flex-1 min-w-0">
            {title && (
              <p
                className={cn(
                  "text-sm font-medium leading-5",
                  colorClasses.title
                )}
              >
                {title}
              </p>
            )}
            {message && (
              <p className={cn("text-sm leading-5 mt-1", colorClasses.message)}>
                {message}
              </p>
            )}
          </div>
          <div className="ml-4 flex-shrink-0">
            <button
              onClick={handleClose}
              className={cn(
                "inline-flex rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors",
                "hover:bg-black hover:bg-opacity-10",
                colorClasses.icon
              )}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Toast };
