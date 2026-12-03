const getElement = (id) => document.getElementById(id);
const getElements = (selector) => document.querySelectorAll(selector);
const addEvent = (element, event, handler) => {
  if (element) {
    element.addEventListener(event, handler, false);
  }
};

const lightSwitch = getElement("lightSwitch");

if (lightSwitch) {
  lightSwitch.checked = localStorage.getItem("lightSwitch") === "checked";

  addEvent(lightSwitch, "change", () => {
    if (lightSwitch.checked) {
      localStorage.setItem("lightSwitch", "checked");
    } else {
      localStorage.removeItem("lightSwitch");
    }
  });
}

addEvent(document, "DOMContentLoaded", () => {
  document.documentElement.removeAttribute("class");
  setTimeout(() => document.body.setAttribute("data-flash", "reduced"), 99);

  const toc = getElement("toc");
  if (toc && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const link = toc.querySelector(`a[href="#${entry.target.id}"]`);
        if (link) {
          link.parentNode.className = entry.intersectionRatio > 0 ? "act" : "";
        }
      });
    });

    getElements("h2[id], h3[id]").forEach((heading) => {
      observer.observe(heading);
    });
  }

  const docPanel = getElement("doc-panel");
  if (!docPanel) return;

  const actions = document.querySelector(".doc-actions");
  if (!actions) {
    docPanel.remove();
    return;
  }

  docPanel.append(actions);
  docPanel.removeAttribute("style");
});
