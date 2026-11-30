export function initPrintPreview() {
  const toggleBtn = document.getElementById("btn-toggle-preview");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const html = document.documentElement;
    const isPrintPreview = html.getAttribute("data-mode") === "print";

    if (isPrintPreview) {
      html.removeAttribute("data-mode");
      toggleBtn.textContent = "Aperçu impression";
    } else {
      html.setAttribute("data-mode", "print");
      toggleBtn.textContent = "Mode application";
    }
  });
}
