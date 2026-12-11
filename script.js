const GITHUB_USERNAME = "OriAdkins"; 

// Add fade-in animation to sections
function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });
}

async function loadGitHubProjects() {
  const dynamicProjectsContainer = document.getElementById("dynamic-projects");
  
  // Show loading state
  dynamicProjectsContainer.innerHTML = '<div class="loading">Loading projects...</div>';
  
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated`);
    
    if (!response.ok) {
      throw new Error("Failed to fetch GitHub repositories");
    }
    
    const repos = await response.json();

    // Only show non-fork repos and limit to most important ones
    // (HoneyWatch is skipped because it already has its own Featured Project section)
    const filteredRepos = repos.filter(repo => !repo.fork && repo.name.toLowerCase() !== "honeywatch").slice(0, 6);

    // Clear loading state
    dynamicProjectsContainer.innerHTML = "";

    if (filteredRepos.length === 0) {
      dynamicProjectsContainer.innerHTML = '<p style="color: #8892b0; text-align: center;">No public repositories available at the moment.</p>';
      return;
    }

    filteredRepos.forEach((repo, index) => {
      // Create a wrapper div with the same styling
      const projectItem = document.createElement("div");
      projectItem.classList.add("project-item");

      // Format a description (fallback if none provided)
      const description = repo.description || "A comprehensive project showcasing technical expertise and problem-solving capabilities.";
      
      // Get language information
      const language = repo.language || "Mixed";
      
      // Format dates
      const lastUpdated = new Date(repo.updated_at).toLocaleDateString();

      // Add star count and language color
      const stars = repo.stargazers_count > 0 ? ` ⭐ ${repo.stargazers_count}` : '';

      // Populate the HTML
      projectItem.innerHTML = `
        <h3>${repo.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h3>
        <p>${description}</p>
        <div class="tech-stack">
          <span class="tech-tag">${language}</span>
          ${repo.topics ? repo.topics.slice(0, 3).map(topic => `<span class="tech-tag">${topic}</span>`).join('') : ''}
          ${stars ? `<span class="tech-tag" style="background: rgba(255, 193, 7, 0.2); color: #ffc107;">${stars}</span>` : ''}
        </div>
        <p style="margin-top: 1rem;">
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">View on GitHub →</a>
          ${repo.homepage ? ` | <a href="${repo.homepage}" target="_blank" rel="noopener noreferrer">Live Demo →</a>` : ''}
        </p>
        <p style="font-size: 0.9rem; color: #64ffda; margin-top: 0.5rem;">Last updated: ${lastUpdated}</p>
      `;

      // Add staggered animation
      projectItem.style.animationDelay = `${index * 0.1}s`;
      projectItem.classList.add('fade-in');

      // Append to the container
      dynamicProjectsContainer.appendChild(projectItem);
    });
    
  } catch (error) {
    console.error("Error loading GitHub projects:", error);
    dynamicProjectsContainer.innerHTML = '<p style="color: #8892b0; text-align: center;">Unable to load projects at this time. Please visit my <a href="https://github.com/OriAdkins" target="_blank" style="color: #64ffda;">GitHub profile</a> directly.</p>';
  }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = target.offsetTop - navHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Add active nav highlight
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  loadGitHubProjects();
  addScrollAnimations();
  initSmoothScrolling();
  initNavHighlight();
});
