import React from "react";
import { Navigate } from "react-router-dom";
const ProtectedRoute = ({ check, children }) => {
  if (check) {
    return children;
  }
  return <Navigate to="/signin" replace={true} />;
};

export default ProtectedRoute;
