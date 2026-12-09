// Render project cards from this list; the first three are visible initially.
const projects = [
  { image: "img/project-1.jpg", title: "title", description: "description" },
  { image: "img/project-2.jpg", title: "title", description: "description" },
  { image: "img/project-3.jpg", title: "title", description: "description" },
  { image: "img/project-4.jpg", title: "title", description: "description" },
  { image: "img/project-5.jpg", title: "title", description: "description" },
  { image: "img/project-6.jpg", title: "title", description: "description" },
];

const projectGrid = document.querySelector(".project-grid");

if (projectGrid) {
  projects.forEach((project, index) => {
    const card = document.createElement("article");
    const thumbnail = document.createElement("div");
    const copy = document.createElement("div");
    const title = document.createElement("h3");
    const description = document.createElement("p");

    card.className = "project-card";
    card.hidden = index >= 3;
    thumbnail.className = "project-thumbnail";
    thumbnail.style.backgroundImage = `url("${project.image}")`;
    thumbnail.setAttribute("aria-hidden", "true");
    copy.className = "project-copy";
    title.textContent = project.title;
    description.textContent = project.description;

    copy.append(title, description);
    card.append(thumbnail, copy);
    projectGrid.append(card);
  });
}
