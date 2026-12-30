"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const viewers = [...document.querySelectorAll(".interactive-model")];
  const update = (viewer, state, message) => {
    const status = viewer.closest(".model-card")?.querySelector(".model-status");
    if (!status) return;
    status.classList.remove("loaded", "error");
    status.classList.add(state);
    status.textContent = message;
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function updateRotation() { viewers.forEach(v => v.toggleAttribute("auto-rotate", !reducedMotion.matches)); }
  updateRotation();
  reducedMotion.addEventListener("change", updateRotation);
  viewers.forEach(viewer => {
    const name = viewer.dataset.name || "Model";
    const loaded = () => update(viewer, "loaded", `${name} preview ready.`);
    viewer.addEventListener("load", loaded);
    viewer.addEventListener("error", () => update(viewer, "error", "Preview unavailable. Try downloading the model."));
    if (viewer.loaded) loaded();
  });
  const timeout = setTimeout(() => viewers.forEach(v => update(v, "error", "3D viewer unavailable. Try downloading the model.")), 8000);
  customElements.whenDefined("model-viewer").then(() => {
    clearTimeout(timeout);
    viewers.forEach(v => { if (v.loaded) update(v, "loaded", `${v.dataset.name} preview ready.`); });
  });
});
