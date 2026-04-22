import React from "react";
import { BrowserRouter } from "react-router-dom";
import RoutesComponent from "./Routes/Routes";
import { ToastProvider } from "./components/ToastContext";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <RoutesComponent />
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
