// Change this to your real email address before publishing the website.
const PORTFOLIO_EMAIL = "your.email@example.com";

const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (PORTFOLIO_EMAIL === 'kwizerasalvator16@gmail.com.com') {
      alert('Website owner: replace your.email@example.com in assets/js/main.js with your real email address first.');
      return;
    }
    const name = document.getElementById('visitorName').value.trim();
    const email = document.getElementById('visitorEmail').value.trim();
    const subject = document.getElementById('messageSubject').value.trim();
    const message = document.getElementById('visitorMessage').value.trim();
    const body = `From: ${name}\nReply email: ${email}\n\n${message}`;
    window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
