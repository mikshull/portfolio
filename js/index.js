const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Avaa valikko" : "Sulje valikko");
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Avaa valikko");
      navigation.classList.remove("open");
    }
  });
}

const projectsToggle = document.querySelector(".projects-toggle");
const projectsSection = projectsToggle?.closest(".projects");
const hiddenProjects = document.querySelectorAll(".project-card[hidden]");

if (projectsToggle && projectsSection && hiddenProjects.length > 0) {
  projectsToggle.addEventListener("click", () => {
    const showAll = projectsToggle.getAttribute("aria-expanded") !== "true";

    hiddenProjects.forEach((project) => {
      project.hidden = !showAll;
    });

    projectsSection.classList.toggle("expanded", showAll);
    projectsToggle.setAttribute("aria-expanded", String(showAll));
    projectsToggle.textContent = showAll
      ? "Näytä vähemmän"
      : "Näytä kaikki projektit";
  });
}