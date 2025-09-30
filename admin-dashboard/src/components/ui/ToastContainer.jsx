import React from "react";
import { Toast } from "./Toast";

const ToastContainer = ({ toasts, onRemove, position = "top-right" }) => {
  const positionClasses = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  };

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      <div className="flex flex-col space-y-1">
        {toasts.map((toast, index) => (
          <div
            key={toast.id}
            className="pointer-events-auto"
            style={{
              transform: `translateY(${index * 4}px)`,
              zIndex: 50 - index,
            }}
          >
            <Toast {...toast} onClose={onRemove} />
          </div>
        ))}
      </div>
    </div>
  );
};

export { ToastContainer };
