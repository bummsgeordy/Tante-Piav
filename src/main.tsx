import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { registerServiceWorker } from "./utils/registerServiceWorker";
import { readRoute } from "./utils/navigation";
import { pagePath } from "./utils/routes";
import "./installHelp.css";
import "./diagnostic-start.css";
import "./styles/index.css";
import "./diagnostic-brand.css";

// Resolve once before pushState can change how a relative base is interpreted.
const base = document.querySelector("base")!;
base.href = document.baseURI;
const root = document.getElementById("root")!;
const initialRoute = readRoute();
const app = (
  <React.StrictMode>
    <AppErrorBoundary>
      <App initialRoute={initialRoute} />
    </AppErrorBoundary>
  </React.StrictMode>
);

// Old bookmarks (#symptoms etc.) and the development shell start on a different view.
if (root.dataset.path === pagePath(initialRoute.page, initialRoute.symptomId) &&
    !(initialRoute.page === "app" && initialRoute.symptomId)) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}

registerServiceWorker();
