// Animate skill bars when in viewport
const groups = document.querySelectorAll('.skill-group');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
    }
  });
}, { threshold: 0.2 });

groups.forEach(g => observer.observe(g));

// Animate stats counter
const statNumbers = document.querySelectorAll('.stat-number');
const statObserverOptions = {
  threshold: 0.5
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stat = entry.target;
      const text = stat.textContent;
      const isPercentage = text.includes('%');
      const targetValue = parseInt(text);
      
      let currentValue = 0;
      const increment = targetValue / 50;
      const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          stat.textContent = isPercentage ? targetValue + '%' : targetValue + '+';
          clearInterval(timer);
        } else {
          stat.textContent = isPercentage ? 
            Math.floor(currentValue) + '%' : 
            Math.floor(currentValue) + '+';
        }
      }, 30);
      
      statObserver.unobserve(stat);
    }
  });
}, statObserverOptions);

statNumbers.forEach(stat => {
  statObserver.observe(stat);
});

// Scroll progress indicator
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  progressBar.style.width = scrolled + '%';
});

// Hover effect for skill tags
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach(tag => {
  tag.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px) scale(1.05)';
  });
  
  tag.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Click to show skill details
const skillItems = document.querySelectorAll('.skill');
skillItems.forEach(item => {
  item.addEventListener('click', function() {
    const skillName = this.querySelector('.skill-name span').textContent;
    const skillPercentage = this.querySelector('.percentage').textContent;
    
    // Create a tooltip-like effect
    const tooltip = document.createElement('div');
    tooltip.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(21, 21, 21, 0.95);
      border: 2px solid #ff8c00;
      border-radius: 10px;
      padding: 20px;
      z-index: 10000;
      max-width: 300px;
      text-align: center;
      backdrop-filter: blur(10px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    `;
    
    tooltip.innerHTML = `
      <h3 style="color: #ff8c00; margin-bottom: 10px;">${skillName}</h3>
      <div style="font-size: 2rem; font-weight: bold; margin-bottom: 10px;">${skillPercentage}</div>
      <p style="color: #aaa; font-size: 0.9rem;">Click anywhere to close</p>
    `;
    
    document.body.appendChild(tooltip);
    
    // Remove tooltip on click
    const removeTooltip = () => {
      document.body.removeChild(tooltip);
      document.removeEventListener('click', removeTooltip);
    };
    
    setTimeout(() => {
      document.addEventListener('click', removeTooltip);
    }, 100);
  });
});

// Add some interactivity to the page
document.addEventListener('DOMContentLoaded', () => {
  // Add a subtle pulse animation to skill groups
  setInterval(() => {
    const randomGroup = groups[Math.floor(Math.random() * groups.length)];
    randomGroup.style.boxShadow = '0 0 30px rgba(255, 140, 0, 0.3)';
    
    setTimeout(() => {
      randomGroup.style.boxShadow = '';
    }, 1000);
  }, 3000);
});