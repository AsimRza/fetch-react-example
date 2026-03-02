import React from "react";
import { Outlet } from "react-router";
import "./index.css";

const AuthLayout = () => {
  return (
    <div className="auth-page">
      <h1>HI am auth page</h1>

      <div className="auth-container">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
