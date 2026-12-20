let activeRegistration: ServiceWorkerRegistration | null = null;
let isReloading = false;

const announceUpdate = () => window.dispatchEvent(new Event("tante-piav-update-available"));

export function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !import.meta.env.PROD) {
    return;
  }

  window.addEventListener("load", async () => {
    const serviceWorkerUrl = new URL("service-worker.js", document.baseURI);
    const installed = matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone;
    if (installed && navigator.storage?.persist) {
      void navigator.storage.persist().catch(() => { /* Best-effort storage still works. */ });
    }

    try {
      const registration = await navigator.serviceWorker.register(serviceWorkerUrl, { updateViaCache: "none" });
      activeRegistration = registration;

      if (registration.waiting && navigator.serviceWorker.controller) {
        announceUpdate();
      }

      function watchInstall() {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            announceUpdate();
          }
        });
      }
      watchInstall();
      registration.addEventListener("updatefound", watchInstall);

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && navigator.onLine) {
          void registration.update().catch(() => { /* Keep the installed version offline. */ });
        }
      });
    } catch (error) {
      console.warn("Service Worker konnte nicht registriert werden.", error);
    }
  });

  let controlled = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!controlled) {
      controlled = true;
      return;
    }
    if (!isReloading) {
      isReloading = true;
      window.location.reload();
    }
  });
}

export function activateServiceWorkerUpdate() {
  activeRegistration?.waiting?.postMessage({ type: "SKIP_WAITING" });
}
