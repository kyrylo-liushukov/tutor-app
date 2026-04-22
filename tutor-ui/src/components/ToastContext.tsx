import React, { createContext, useState, useCallback } from "react";
import { Snackbar, Alert, AlertColor } from "@mui/material";

export interface ToastContextType {
  showToast: (message: string, severity?: AlertColor, hideDuration?: number) => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<AlertColor>("error");
  const [hideDuration, setHideDuration] = useState(4000);

  const showToast = useCallback((msg: string, sev: AlertColor = "error", dur: number = 4000) => {
    setMessage(msg);
    setSeverity(sev);
    setHideDuration(dur);
    setOpen(true);
  }, []);

  const handleClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Snackbar
        key={message}
        open={open} 
        autoHideDuration={hideDuration} 
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity={severity} variant="filled" sx={{ width: "100%" }}>
          {message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
};
