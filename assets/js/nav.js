export function initNavigation() {
  const navContainer = document.getElementById("app-nav");
  if (!navContainer) return;

  const basePath = navContainer.getAttribute("data-base-path") || ".";
  const currentPath = window.location.pathname;

  const links = [
    { label: "Accueil", path: "index.html" },
    { label: "Typographie", path: "guides/pense-bete-typographie.html" },
    {
      label: "Modèle Personnage",
      path: "modeles-novelwriter/modele-fiche-personnage.html",
    },
  ];

  const isCurrentPage = (linkPath) => {
    if (linkPath === "index.html") {
      return currentPath.endsWith("/") || currentPath.endsWith("/index.html");
    }
    return currentPath.endsWith(linkPath);
  };

  const linksHtml = links
    .map((link) => {
      const activeClass = isCurrentPage(link.path)
        ? " top-nav__link--active"
        : "";
      return `<li><a href="${basePath}/${link.path}" class="top-nav__link${activeClass}">${link.label}</a></li>`;
    })
    .join("");

  navContainer.innerHTML = `
    <nav class="top-nav" aria-label="Navigation principale">
      <div class="top-nav__inner">
        <a href="${basePath}/index.html" class="top-nav__brand">Ressources d’écriture</a>
        <ul class="top-nav__links">
          ${linksHtml}
        </ul>
      </div>
    </nav>
  `;
}
