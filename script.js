function toggleMenu() {
  const menu = document.querySelector('.menu');
  menu.classList.toggle('active');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    // Close mobile menu after click
    document.querySelector('.menu')?.classList.remove('active');
  });
});

// Optional: Auto-update "Last Stock Update" text
const updateDate = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
document.querySelectorAll('.last-update').forEach(el => el.textContent = `Update terakhir: ${updateDate}`);