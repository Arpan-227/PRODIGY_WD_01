// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Form Handling
document.getElementById('applicationForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const requiredFields = ['fullName', 'email', 'phone', 'motivation'];
  const missing = requiredFields.filter(f => !formData.get(f));

  if (missing.length) {
    alert('Please fill all required fields: ' + missing.join(', '));
    return;
  }

  const btn = this.querySelector('.submit-btn');
  btn.textContent = 'Submitting...';
  btn.disabled = true;

  setTimeout(() => {
    alert('🎉 Application submitted successfully!');
    this.reset();
    btn.textContent = 'Submit Application';
    btn.disabled = false;
  }, 2000);
});

// Scroll To Top Button
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50)
    navbar.style.background = 'rgba(26, 35, 126, 0.98)';
  else
    navbar.style.background = 'rgba(26, 35, 126, 0.95)';
});

// Privacy and Terms
function showPrivacyPolicy() {
  alert('Privacy Policy: We respect your data privacy and use it only for internship purposes.');
}
function showTerms() {
  alert('Terms of Service: By applying, you agree to InternEdge’s terms and conditions.');
}
