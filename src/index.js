import React from "react";
import ReactDOM from "react-dom/client";
import App from "./src/App";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const isLoggedIn = localStorage.getItem("token"); // or "loggedIn" if you're using a flag

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/dashboard" /> : <Navigate to="/login" />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="*" element={<App />} /> {/* fallback for other routes */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
