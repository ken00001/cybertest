import React, { createContext, useContext } from "react";
import { ToastContainer } from "../components/common/ToastContainer";
import { useToast } from "../hooks/useToast";

const ToastContext = createContext();

export const ToastProvider = ({ children, position = "top-right" }) => {
  const toast = useToast();

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer
        toasts={toast.toasts}
        onRemove={toast.removeToast}
        position={position}
      />
    </ToastContext.Provider>
  );
};

export const useToastContext = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToastContext must be used within a ToastProvider");
  }
  return context;
};
