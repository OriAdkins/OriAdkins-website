// Fetch GitHub projects
async function fetchGitHubProjects() {
    const response = await fetch('https://api.github.com/users/YOUR_GITHUB_USERNAME/repos');
    const data = await response.json();

    const projectsList = document.getElementById('projects-list');
    projectsList.innerHTML = ''; // Clear the list before adding new items

    data.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.classList.add('project');
        projectElement.innerHTML = `
            <h3>${project.name}</h3>
            <p>${project.description ? project.description : 'No description available.'}</p>
            <a href="${project.html_url}" target="_blank">View on GitHub</a>
        `;
        projectsList.appendChild(projectElement);
    });
}

// Simple animation with anime.js
anime({
    targets: 'h1',
    translateY: [-100, 0],
    opacity: [0, 1],
    duration: 1500,
    easing: 'easeOutExpo'
});


// Call the function to load GitHub projects
fetchGitHubProjects();
