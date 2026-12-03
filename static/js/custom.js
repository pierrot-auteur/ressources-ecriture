async function initMdViewer() {
  const codeBlock = document.getElementById("md-viewer-content");
  const copyBtn = document.getElementById("btn-copy-md");
  if (!codeBlock) return;

  const mdPath = codeBlock.getAttribute("data-md-src");
  if (mdPath) {
    try {
      const response = await fetch(mdPath);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      codeBlock.textContent = await response.text();
    } catch (error) {
      codeBlock.textContent =
        "Impossible de charger le fichier Markdown automatiquement.";
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codeBlock.textContent);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Copié dans le presse-papiers !";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      } catch (error) {
        copyBtn.textContent = "Erreur lors de la copie";
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initMdViewer();
});
