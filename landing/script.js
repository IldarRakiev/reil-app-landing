document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  const hero = document.getElementById('hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const bg = hero.querySelector('.hero__bg');
      if (bg) bg.style.transform = `translateY(${y * 0.3}px)`;

      const phone = hero.querySelector('.hero__phone');
      if (phone) phone.style.transform = `translateY(${y * -0.15}px)`;
    }, { passive: true });
  }
});
