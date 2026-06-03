// ─── NAVBAR STICKY ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => { navLinks.classList.remove('open'); });
});

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ─── COUNTER ANIMATION ───
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current) + suffix;
  }, 25);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('[data-count]');
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const suffix = counter.dataset.suffix || '';
        animateCounter(counter, target, suffix);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.getElementById('statistik');
if (statsSection) statsObserver.observe(statsSection);

// ─── FAQ ACCORDION ───
document.querySelectorAll('.accordion-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.accordion-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.accordion-body').style.maxHeight = '0';
    });
    // Open clicked
    if (!isOpen) {
      item.classList.add('open');
      const body = item.querySelector('.accordion-body');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ─── VIDEO MODAL ───
const videos = [
  { id: 'dQw4w9WgXcQ', title: 'Cara Mengatasi Kecanduan Gadget', cat: 'Kecanduan Digital', dur: '12:34' },
  { id: 'dDG3gxB-FaA', title: 'Video Edukasi MindRecovery', cat: 'Kecanduan Digital', dur: '10:15' },
  { id: '3JZ_D3ELwOQ', title: 'Teknik Relaksasi untuk Mengurangi Stres', cat: 'Self Healing', dur: '08:20' },
  { id: 'aXItOY0sLRY', title: 'Memahami dan Mengelola Kecemasan', cat: 'Psikologi', dur: '15:45' },
  { id: 'inpok4MKVLM', title: 'Motivasi Harian untuk Kesehatan Mental', cat: 'Motivasi', dur: '07:12' },
  { id: '5lGbLGeVMEI', title: 'Teknik Mindfulness & Meditasi Dasar', cat: 'Self Healing', dur: '20:00' },
  { id: 'oGclMaXjXNM', title: 'Mengelola Emosi dengan Efektif', cat: 'Manajemen Emosi', dur: '11:05' },
];

const videoGrid = document.getElementById('videoGrid');
const modal = document.getElementById('videoModal');
const modalTitle = document.getElementById('modalTitle');
const videoFrame = document.getElementById('videoFrame');
const modalClose = document.getElementById('modalClose');

function renderVideos(filter = 'Semua') {
  videoGrid.innerHTML = '';
  const filtered = filter === 'Semua' ? videos : videos.filter(v => v.cat === filter);
  filtered.forEach(video => {
    const card = document.createElement('div');
    card.className = 'video-card fade-in';
    card.dataset.cat = video.cat;
    card.innerHTML = `
      <div class="video-thumb">
        <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg" alt="${video.title}" loading="lazy">
        <div class="play-btn">▶</div>
      </div>
      <div class="video-info">
        <div class="video-meta">
          <span class="video-cat">${video.cat}</span>
          <span class="video-dur">⏱ ${video.dur}</span>
        </div>
        <h4>${video.title}</h4>
        <button class="btn-tonton" onclick="openModal('${video.id}', '${video.title}')">▶ Tonton Sekarang</button>
      </div>
    `;
    card.addEventListener('click', () => openModal(video.id, video.title));
    videoGrid.appendChild(card);
  });
  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('#videoGrid .fade-in').forEach(el => el.classList.add('visible'));
  }, 50);
}

function openModal(id, title) {
  modalTitle.textContent = title;
  videoFrame.src = `https://www.youtube.com/embed/${id}?autoplay=1`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  videoFrame.src = '';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderVideos(btn.dataset.filter);
  });
});

renderVideos();

// ─── TESTIMONIAL SLIDER ───
const track = document.getElementById('testiTrack');
const dots = document.querySelectorAll('.dot');
let current = 0;
let slideInterval;
const totalSlides = 3; // groups of 3

function goToSlide(n) {
  current = (n + totalSlides) % totalSlides;
  const itemWidth = track.children[0]?.offsetWidth || 0;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

function startSlider() {
  slideInterval = setInterval(() => goToSlide(current + 1), 4500);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { clearInterval(slideInterval); goToSlide(i); startSlider(); });
});

document.getElementById('prevBtn')?.addEventListener('click', () => {
  clearInterval(slideInterval); goToSlide(current - 1); startSlider();
});
document.getElementById('nextBtn')?.addEventListener('click', () => {
  clearInterval(slideInterval); goToSlide(current + 1); startSlider();
});

startSlider();

// ─── FADE IN ON SCROLL ───
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ─── FORM SUBMIT ───
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    btn.textContent = 'Mengirim...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ Pesan Terkirim!';
      btn.style.background = '#10B981';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'Kirim Pesan';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}
