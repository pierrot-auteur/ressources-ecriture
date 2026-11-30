import { initNavigation } from "./nav.js";
import { initPrintPreview } from "./print-preview.js";
import { initMdViewer } from "./md-viewer.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initPrintPreview();
  initMdViewer();
});
