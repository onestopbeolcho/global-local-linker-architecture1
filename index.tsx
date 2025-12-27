
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log("[GLORY] Launching Production Kernel...");

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("[GLORY] Root element not found. Core system halted.");
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("[GLORY] UI Kernel Mounted Successfully.");
} catch (e) {
  console.error("[GLORY] Boot Failure:", e);
}
