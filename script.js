document.addEventListener("DOMContentLoaded", () => {
  // PROGRAMMING LANGUAGES / TECHNOLOGIES
  const skillsButton = document.querySelector(
    '.work-item[data-section="skills"]',
  );

  // DEVELOPMENT PROJECTS
  const projectsButton = document.querySelector(
    '.work-item[data-section="projects"]',
  );

  const skillsPanel = document.getElementById("skills-details");
  const projectsPanel = document.getElementById("projects-details");

  function togglePanel(button, panel, otherButton, otherPanel) {
    if (!button || !panel) return;

    button.addEventListener("click", (event) => {
      event.preventDefault();

      const isOpen = panel.classList.contains("active");

      panel.classList.toggle("active", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));

      if (otherPanel) {
        otherPanel.classList.remove("active");
      }

      if (otherButton) {
        otherButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  togglePanel(skillsButton, skillsPanel, projectsButton, projectsPanel);

  togglePanel(projectsButton, projectsPanel, skillsButton, skillsPanel);
});
