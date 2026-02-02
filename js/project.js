    // Filter projects by category
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project');

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        projects.forEach(project => {
          const projectCategory = project.getAttribute('data-category');

          if (filterValue === 'all' || filterValue === projectCategory) {
            project.style.display = 'block';
            // Add animation when showing
            project.style.animation = 'fadeUp 0.6s forwards';
          } else {
            project.style.display = 'none';
          }
        });
      });
    });

    // Add hover effect to project cards
    projects.forEach(project => {
      project.addEventListener('mouseenter', () => {
        project.style.zIndex = '10';
      });

      project.addEventListener('mouseleave', () => {
        project.style.zIndex = '1';
      });
    });

    // Animate stats counter
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions_skills = {
      threshold: 0.5
    };

    const observer_skills = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stat = entry.target;
          const targetValue = parseInt(stat.textContent);
          const suffix = stat.textContent.replace(/[0-9]/g, '');
          let currentValue = 0;
          const increment = targetValue / 50;
          const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
              stat.textContent = targetValue + suffix;
              clearInterval(timer);
            } else {
              stat.textContent = Math.floor(currentValue) + suffix;
            }
          }, 30);

          // Stop observing once animation is triggered
          observer_skills.unobserve(stat);
        }
      });
    }, observerOptions_skills);

    statNumbers.forEach(stat => {
      observer_skills.observe(stat);
    });

    // Add click functionality to project links
    document.querySelectorAll('.project-links a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectTitle = link.closest('.project-content').querySelector('h3').textContent;
        const linkType = link.classList.contains('live-link') ? 'Live Demo' : 'Source Code';

        // In a real implementation, this would navigate to the actual link
        // For demo purposes, we'll just show an alert
        alert(`You clicked on the "${linkType}" link for "${projectTitle}".\n\nIn a real implementation, this would navigate to the appropriate URL.`);
      });
    });