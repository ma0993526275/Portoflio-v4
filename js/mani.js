
// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  menuToggle.innerHTML = navMenu.classList.contains('active') 
    ? '<i class="fas fa-times"></i>' 
    : '<i class="fas fa-bars"></i>';
});

// Close menu when clicking on a link
const navItems = document.querySelectorAll('#nav-menu li');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    navMenu.classList.remove('active');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});


    document.addEventListener('DOMContentLoaded', function () {


      // Intersection Observer for scroll animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, observerOptions);

      // Observe cards
      document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
      });

      // Observe timeline steps
      document.querySelectorAll('.step').forEach(step => {
        observer.observe(step);
      });

      // Add hover effect to cards
      document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', function () {
          this.style.transform = 'translateY(-12px)';
        });

        card.addEventListener('mouseleave', function () {
          if (!this.classList.contains('process-step')) {
            this.style.transform = 'translateY(0)';
          }
        });
      });

      // Initialize cards and steps as not visible
      document.querySelectorAll('.card, .step').forEach(el => {
        el.classList.remove('visible');
      });

      // Trigger initial animation for first section
      setTimeout(() => {
        document.querySelectorAll('#how-it-works .card').forEach((card, index) => {
          setTimeout(() => {
            card.classList.add('visible');
          }, index * 150);
        });
      }, 300);
    });
  