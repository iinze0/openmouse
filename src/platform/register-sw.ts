export function registerServiceWorker(): void {
  // The worker precaches root-relative paths, so it only works when served from "/".
  if (!import.meta.env.PROD || import.meta.env.BASE_URL !== "/" || !("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("/sw.js").catch(() => {
    });
  });
}
