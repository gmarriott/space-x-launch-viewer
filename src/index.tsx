import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./assets/styles/index.scss";
import { App } from "./components/App";
import { LaunchProvider } from "./contexts/LaunchContext/LaunchContext";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <LaunchProvider>
      <App />
    </LaunchProvider>
  </React.StrictMode>
);
