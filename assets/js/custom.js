function bindCopyButton(button, getText, copiedText, errorText) {
  const originalText = button.textContent;
  let resetTimeout;

  button.addEventListener("click", async () => {
    window.clearTimeout(resetTimeout);

    try {
      await navigator.clipboard.writeText(getText());
      button.textContent = copiedText;
    } catch (error) {
      console.error("Could not copy text to the clipboard.", error);
      button.textContent = errorText;
    }

    resetTimeout = window.setTimeout(() => {
      button.textContent = originalText;
    }, 2000);
  });
}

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
      console.error("Could not load the Markdown template.", error);
      codeBlock.textContent =
        "Impossible de charger le fichier Markdown automatiquement.";
    }
  }

  if (copyBtn) {
    bindCopyButton(
      copyBtn,
      () => codeBlock.textContent,
      "Copié dans le presse-papiers !",
      "Échec de la copie",
    );
  }
}

function initCodeCopyButtons() {
  document.querySelectorAll(".highlight pre > code").forEach((codeBlock) => {
    const container = codeBlock.closest(".highlight");
    if (!container || container.querySelector(".code-copy-button")) return;

    container.classList.add("code-copy-container");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--secondary code-copy-button";
    button.textContent = "Copier le code";
    button.setAttribute("aria-label", "Copier le bloc de code");
    container.append(button);

    bindCopyButton(button, () => codeBlock.textContent, "Copié !", "Échec de la copie");
  });
}

function initPrintButton() {
  document.querySelectorAll("[data-print-page]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMdViewer();
  initCodeCopyButtons();
  initPrintButton();
});
