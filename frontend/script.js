document.addEventListener('DOMContentLoaded', () => {
    console.log("JavaScript file loaded successfully!");
    
    // --- FEATURE 1: FIXED GLOBAL DARK MODE TOGGLE ---
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check if user has a preference saved already, default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Explicitly set the data-theme attribute right away
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Update DOM, LocalStorage, and the button emoji
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });

    // --- FEATURE 2: MY COMPREHENSIVE PROJECTS LIST ---
    const myProjects = [
        {
            title: "Hostel Finder AI",
            description: "An intelligent, AI-driven hostel recommendation platform for students helping them easily locate optimal local housing choices.",
            technologies: ["React", "Node.js", "MongoDB"]
        },
        {
            title: "Customer Retail ML Project",
            description: "A data science machine learning analytical platform targeted at identifying customer purchasing behaviors and market sector trends.",
            technologies: ["Python", "Pandas", "Scikit-Learn"]
        },
        {
            title: "Trainee Management System",
            description: "A comprehensive backend administration control system managed to monitor trainee onboarding progress and performance tracking workflows.",
            technologies: ["JavaScript", "Express", "MySQL"]
        }
    ];

    function renderProjectsList() {
        const projectContainer = document.querySelector('.project-grid');
        if (!projectContainer) return;

        projectContainer.innerHTML = ''; // Clear container

        myProjects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <div class="project-img-placeholder">📷 Project Media</div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="tags">
                        ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="#" class="btn-link">Live Demo</a>
                        <a href="#" class="btn-link target-git">GitHub</a>
                    </div>
                </div>
            `;
            projectContainer.appendChild(projectCard);
        });
    }

    renderProjectsList();
});