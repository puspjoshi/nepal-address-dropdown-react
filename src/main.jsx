import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import './index.css';
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(
  <BrowserRouter>
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      <App />
    </div>
  </BrowserRouter>
);