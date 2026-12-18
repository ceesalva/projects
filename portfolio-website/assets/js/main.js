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
  const status = document.getElementById('formStatus');
  const button = contactForm.querySelector('button[type="submit"]');
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending...';
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(contactForm)
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      status.textContent = 'Message sent. Thank you!';
      contactForm.reset();
    } catch (error) {
      status.textContent = 'Sorry, the message was not sent. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}
// Profile photo with click to zoom
const brand = document.querySelector('.brand');
if (brand) {
  const group = document.createElement('div');
  group.className = 'brand-group';
  brand.before(group);

  const avatar = document.createElement('button');
  avatar.type = 'button';
  avatar.className = 'avatar-button';
  avatar.setAttribute('aria-label', 'Enlarge profile photo');
  avatar.innerHTML = '<img src="assets/css/225070444.jpg" alt="Salvator">';
  group.append(avatar, brand);

  const zoom = document.createElement('dialog');
  zoom.className = 'photo-zoom';
  zoom.innerHTML = '<img src="assets/css/225070444.jpg" alt="Salvator">';
  document.body.append(zoom);

  avatar.addEventListener('click', () => zoom.showModal());
  zoom.addEventListener('click', () => zoom.close());
}