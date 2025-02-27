// Fetch GitHub projects with filtering
async function fetchGitHubProjects() {
    const response = await fetch('https://api.github.com/users/OriAdkins/repos');
    const data = await response.json();

    const selectedRepos = ['MacroMinder', 'IGEMProject', 'Java-HWX', "CSharp_Canvas_Clone"];  // Specify which repos to display

    const filteredRepos = data.filter(repo => selectedRepos.includes(repo.name)); // Filter repos

    const projectsList = document.getElementById('projects-list');
    projectsList.innerHTML = ''; // Clear the list before adding new items

    filteredRepos.forEach(project => {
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
// Call the function to load GitHub projects
fetchGitHubProjects();


// Simple animation with anime.js
anime({
    targets: 'h1',
    translateY: [-100, 0],
    opacity: [0, 1],
    duration: 1500,
    easing: 'easeOutExpo'
});
