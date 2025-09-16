  document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card-items');

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show-card');
          observer.unobserve(entry.target); 
        }
      });
    }, observerOptions);

    cards.forEach(card => {
      observer.observe(card);
    });
  });
