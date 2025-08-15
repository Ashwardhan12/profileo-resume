// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if(a && a.getAttribute('href').length > 1){
    e.preventDefault();
    const id = a.getAttribute('href');
    const target = document.querySelector(id);
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  }
});

// Reveal on scroll
const revealElems = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'none';
      obs.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
revealElems.forEach(el => obs.observe(el));

// Modal for projects
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalImage = document.getElementById('modalImage');
const modalRepo = document.getElementById('modalRepo');

document.querySelectorAll('.open-modal').forEach(btn => {
  btn.addEventListener('click', () => {
    const title = btn.dataset.title || 'Project';
    const desc = btn.dataset.desc || '';
    const img = btn.dataset.img || '';
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalImage.src = img;
    modalImage.alt = title;
    modalRepo.href = '#';
    modal.setAttribute('aria-hidden', 'false');
  });
});

document.querySelectorAll('.modal-close').forEach(b => b.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'true');
}));

modal.addEventListener('click', (e) => {
  if(e.target === modal) modal.setAttribute('aria-hidden','true');
});

// dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

// theme toggle (simple)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-theme') === 'light';
  if(dark){
    document.documentElement.removeAttribute('data-theme');
    themeToggle.textContent = '🌙';
  } else {
    document.documentElement.setAttribute('data-theme','light');
    themeToggle.textContent = '☀️';
  }
});
