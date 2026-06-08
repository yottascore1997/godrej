// ===== HEADER SCROLL & MOBILE MENU =====
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
  });
});

// ===== GALLERY SLIDER =====
const galleryTabs = document.querySelectorAll('.gallery-tab');
const gallerySlides = document.querySelectorAll('.gallery-slide');
const galleryPrev = document.querySelector('.gallery-prev');
const galleryNext = document.querySelector('.gallery-next');

const slideKeys = ['township', 'clubhouse', 'green', 'lifestyle'];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slideKeys.length) % slideKeys.length;
  const key = slideKeys[currentSlide];

  gallerySlides.forEach(slide => {
    slide.classList.toggle('active', slide.dataset.slide === key);
  });

  galleryTabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === key);
  });
}

galleryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const index = slideKeys.indexOf(tab.dataset.tab);
    showSlide(index);
  });
});

galleryPrev.addEventListener('click', () => showSlide(currentSlide - 1));
galleryNext.addEventListener('click', () => showSlide(currentSlide + 1));

setInterval(() => showSlide(currentSlide + 1), 5000);

// ===== ENQUIRY MODAL (all Get Price List & Call buttons) =====
const flyerEnquireModal = document.getElementById('flyerEnquireModal');
const closeFlyerModal = document.getElementById('closeFlyerModal');
const flyerEnquireForm = document.getElementById('flyerEnquireForm');

function openEnquiryModal() {
  flyerEnquireModal?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeEnquiryModal() {
  flyerEnquireModal?.classList.remove('active');
  document.body.style.overflow = '';
}

document.querySelectorAll('.js-open-enquiry').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openEnquiryModal();
  });
});

closeFlyerModal?.addEventListener('click', closeEnquiryModal);

flyerEnquireModal?.addEventListener('click', (e) => {
  if (e.target === flyerEnquireModal) closeEnquiryModal();
});

flyerEnquireForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  handleFormSubmit(e);
  closeEnquiryModal();
});

// ===== LEAD FORMS =====
const heroForm = document.getElementById('heroForm');
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  console.log('New Lead:', {
    ...data,
    source: form.id,
    timestamp: new Date().toISOString()
  });

  const leads = JSON.parse(localStorage.getItem('mayur_leads') || '[]');
  leads.push({ ...data, source: form.id, timestamp: new Date().toISOString() });
  localStorage.setItem('mayur_leads', JSON.stringify(leads));

  form.reset();
  successModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

heroForm.addEventListener('submit', handleFormSubmit);
contactForm.addEventListener('submit', handleFormSubmit);

closeModal.addEventListener('click', () => {
  successModal.classList.remove('active');
  document.body.style.overflow = '';
});

successModal.addEventListener('click', (e) => {
  if (e.target === successModal) {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== ENQUIRE NOW BUTTONS =====
document.querySelectorAll('.enquire-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      contactForm.querySelector('[name="name"]')?.focus();
    }, 600);
  });
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll(
  '.highlight-card, .amenity-card, .plot-card, .testimonial-card, .stat-card'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== PHONE NUMBER FORMATTING =====
document.querySelectorAll('input[type="tel"]').forEach(input => {
  input.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
  });
});
