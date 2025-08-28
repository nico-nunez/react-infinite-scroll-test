// ======== DON'T TOUCH =========
import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { worker } from "./mocks/browser";
import App from "./App.tsx";

worker.start().finally(() =>
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
);
// ======== DON'T TOUCH =========
