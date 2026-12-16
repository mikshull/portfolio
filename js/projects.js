// Render project cards from this list; the first three are visible initially.
const projects = [
  { image: "img/projects/portfoliothumbnail.png", title: "Portfolio", description: "Katsot jo tätä sivua", link: "https://github.com/mikshull/portfolio" },
  { image: "img/project-2.jpg", title: "title", description: "description", link: "" },
  { image: "img/project-3.jpg", title: "title", description: "description", link: "" },
  { image: "img/project-4.jpg", title: "title", description: "description", link: "" },
  { image: "img/project-5.jpg", title: "title", description: "description", link: "" },
  { image: "img/project-6.jpg", title: "title", description: "description", link: "" },
];

const projectGrid = document.querySelector(".project-grid");

if (projectGrid) {
  projects.forEach((project, index) => {
    const card = document.createElement("article");
    const content = project.link
      ? document.createElement("a")
      : document.createElement("div");
    const thumbnail = document.createElement("div");
    const copy = document.createElement("div");
    const title = document.createElement("h3");
    const description = document.createElement("p");

    card.className = "project-card";
    card.hidden = index >= 3;
    if (project.link) {
      card.classList.add("project-card--link");
      content.className = "project-card-link";
      content.href = project.link;
      content.target = "_blank";
      content.rel = "noopener noreferrer";
    }
    thumbnail.className = "project-thumbnail";
    thumbnail.style.backgroundImage = `url("${project.image}")`;
    thumbnail.setAttribute("aria-hidden", "true");
    copy.className = "project-copy";
    title.textContent = project.title;
    description.textContent = project.description;

    copy.append(title, description);
    content.append(thumbnail, copy);
    card.append(content);
    projectGrid.append(card);
  });
}
