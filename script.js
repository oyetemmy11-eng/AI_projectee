// DOM Elements
const viewProjectsBtn = document.getElementById('viewProjectsBtn');
const notification = document.getElementById('notification');
const countdownElement = document.getElementById('countdown');

// Button click event handler
viewProjectsBtn.addEventListener('click', function() {
    // Show notification with countdown
    notification.classList.add('active');
    
    // Start countdown from 3 to 0
    let countdown = 3;
    countdownElement.textContent = countdown;
    
    const countdownInterval = setInterval(() => {
        countdown--;
        countdownElement.textContent = countdown;
        
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            
            // Simulate project page loading
            simulateProjectPageLoad();
        }
    }, 1000);
    
    // Animate button on click
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 200);
});

// Simulate loading projects page
function simulateProjectPageLoad() {
    // Change button text and disable it temporarily
    const btnText = viewProjectsBtn.querySelector('.btn-text');
    const originalText = btnText.textContent;
    btnText.textContent = 'Loading Projects...';
    viewProjectsBtn.disabled = true;
    
    // Show success message in notification
    notification.innerHTML = '<p><i class="fas fa-check-circle"></i> Projects page loaded successfully!</p>';
    
    // After 2 seconds, redirect to a simulated projects page
    setTimeout(() => {
        // In a real scenario, this would redirect to an actual projects page
        // For this demo, we'll create a simple simulated page
        createProjectsPage();
    }, 2000);
}

// Create a simulated projects page
function createProjectsPage() {
    // Create overlay for projects
    const projectsOverlay = document.createElement('div');
    projectsOverlay.id = 'projectsOverlay';
    projectsOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(10, 14, 23, 0.95);
        z-index: 1000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 40px;
        opacity: 0;
        transition: opacity 0.5s ease;
    `;
    
    // Create projects container
    const projectsContainer = document.createElement('div');
    projectsContainer.innerHTML = `
        <h2 style="font-size: 2.5rem; margin-bottom: 30px; background: linear-gradient(90deg, #00dbde, #fc00ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">My Projects</h2>
        <div class="projects-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 30px; max-width: 1000px; margin-bottom: 40px;">
            ${generateProjectCards()}
        </div>
        <button id="closeProjectsBtn" style="background: linear-gradient(90deg, #00dbde, #fc00ff); color: white; border: none; padding: 15px 40px; border-radius: 50px; font-size: 1.2rem; cursor: pointer; font-weight: 600;">Back to Home</button>
    `;
    
    projectsOverlay.appendChild(projectsContainer);
    document.body.appendChild(projectsOverlay);
    
    // Fade in the overlay
    setTimeout(() => {
        projectsOverlay.style.opacity = '1';
    }, 10);
    
    // Add event listener to close button
    setTimeout(() => {
        document.getElementById('closeProjectsBtn').addEventListener('click', () => {
            projectsOverlay.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(projectsOverlay);
                
                // Reset button text and enable it
                const btnText = viewProjectsBtn.querySelector('.btn-text');
                btnText.textContent = 'View My Projects';
                viewProjectsBtn.disabled = false;
                
                // Hide notification
                notification.classList.remove('active');
            }, 500);
        });
    }, 100);
    
    // Reset notification after projects page is shown
    setTimeout(() => {
        notification.classList.remove('active');
    }, 1000);
}

// Generate project cards HTML
function generateProjectCards() {
    const projects = [
        { title: 'E-commerce Platform', category: 'Web Development', color: '#00dbde' },
        { title: 'AI Chat Assistant', category: 'Artificial Intelligence', color: '#fc00ff' },
        { title: 'Mobile Fitness App', category: 'Mobile Development', color: '#00dbde' },
        { title: 'Data Visualization Dashboard', category: 'Data Science', color: '#fc00ff' },
        { title: 'Sustainable Energy Tracker', category: 'Green Tech', color: '#00dbde' },
        { title: 'AR Interior Design Tool', category: 'Augmented Reality', color: '#fc00ff' }
    ];
    
    return projects.map(project => `
        <div class="project-card" style="background: rgba(255, 255, 255, 0.05); border-radius: 15px; padding: 25px; transition: transform 0.3s ease; border-left: 5px solid ${project.color};">
            <div class="project-icon" style="font-size: 2.5rem; margin-bottom: 15px; color: ${project.color}">
                <i class="fas fa-project-diagram"></i>
            </div>
            <h3 style="font-size: 1.5rem; margin-bottom: 10px;">${project.title}</h3>
            <p style="color: #a0a7c2; margin-bottom: 20px;">${project.category}</p>
            <a href="#" style="color: ${project.color}; text-decoration: none; font-weight: 600;">View Details <i class="fas fa-arrow-right"></i></a>
        </div>
    `).join('');
}

// Add floating shapes animation on mouse move
document.addEventListener('mousemove', function(e) {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach(shape => {
        const speed = shape.getAttribute('data-speed') || 0.02;
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        
        shape.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });
});

// Add scroll effect for navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(10, 14, 23, 0.9)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.padding = '20px 30px';
        navbar.style.borderRadius = '0 0 15px 15px';
    } else {
        navbar.style.backgroundColor = 'transparent';
        navbar.style.backdropFilter = 'none';
        navbar.style.padding = '0';
        navbar.style.borderRadius = '0';
    }
});

// Initialize floating shapes with random speeds
document.addEventListener('DOMContentLoaded', function() {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach(shape => {
        const randomSpeed = (Math.random() * 0.03 + 0.01).toFixed(3);
        shape.setAttribute('data-speed', randomSpeed);
    });
    
    // Add typing effect to the tagline
    const tagline = document.querySelector('.tagline');
    const originalText = tagline.textContent;
    tagline.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            tagline.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
});