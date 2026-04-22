import React from "react";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../pages/MainLayout";

const RoutesComponent: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />} />
    </Routes>
  );
};

export default RoutesComponent;
