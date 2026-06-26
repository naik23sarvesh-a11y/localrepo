document.addEventListener("DOMContentLoaded", () => {
    // 1. Theme Toggle Logic
    const themeToggleBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    // Check system preference and localStorage
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Set initial theme
    if (savedTheme) {
        htmlElement.setAttribute("data-theme", savedTheme);
    } else if (systemPrefersDark) {
        htmlElement.setAttribute("data-theme", "dark");
    }

    // Toggle event listener
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });

    // 2. Mobile Burger Menu Logic
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Toggle menu
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        
        // Animate hamburger to 'X' (optional simple CSS animation triggers could go here)
        hamburger.classList.toggle("is-active"); 
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            hamburger.classList.remove("is-active");
        });
    });

    // 3. Skeleton Loader Simulation Logic
    const skeletons = [
        { wrapper: document.getElementById("skills-skeleton"), content: document.getElementById("skills-content") },
        { wrapper: document.getElementById("projects-skeleton"), content: document.getElementById("projects-content") }
    ];

    // Simulate network fetch delay for 1.5 seconds
    setTimeout(() => {
        skeletons.forEach(section => {
            // Add a subtle fade out effect to skeleton
            section.wrapper.style.opacity = '0';
            section.wrapper.style.transition = 'opacity 0.3s ease';
            
            // Wait for fade to finish before swapping display states
            setTimeout(() => {
                section.wrapper.classList.add("hidden");
                section.content.classList.remove("hidden");
                
                // Add fade in effect to content
                section.content.style.opacity = '0';
                section.content.style.animation = 'fadeIn 0.5s forwards';
            }, 300);
        });
    }, 1500);

    // Dynamic Year for Footer
    document.getElementById("year").textContent = new Date().getFullYear();
});