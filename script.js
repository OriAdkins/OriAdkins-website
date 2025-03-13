const GITHUB_USERNAME = "OriAdkins"; 

async function loadGitHubProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated`);
    
    if (!response.ok) {
      throw new Error("Failed to fetch GitHub repositories");
    }
    
    const repos = await response.json();

    // only show non-fork repos:
    const filteredRepos = repos.filter(repo => !repo.fork);

    // Dynamically create HTML for each repo
    const dynamicProjectsContainer = document.getElementById("dynamic-projects");
    dynamicProjectsContainer.innerHTML = ""; // Clear before adding

    filteredRepos.forEach(repo => {
      // Create a wrapper div with the same styling
      const projectItem = document.createElement("div");
      projectItem.classList.add("project-item");

      // Format a description (fallback if none provided)
      const description = repo.description ? repo.description : "No description provided.";

      // Populate the HTML
      projectItem.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${description}</p>
        <p><a href="${repo.html_url}" target="_blank">View on GitHub</a></p>
      `;

      // Append to the container
      dynamicProjectsContainer.appendChild(projectItem);
    });
    
  } catch (error) {
    console.error("Error loading GitHub projects:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadGitHubProjects);
