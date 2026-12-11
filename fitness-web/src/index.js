import { demoMode } from "./services/demoStore";
// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./components/ui/Toast";

const Router = demoMode ? HashRouter : BrowserRouter;
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ToastProvider>
    <ThemeProvider>
      <Router>
        <App />
      </Router>
    </ThemeProvider>
  </ToastProvider>
);
