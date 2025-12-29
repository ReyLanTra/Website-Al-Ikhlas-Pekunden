// ============================================
// MAIN JAVASCRIPT - WEBSITE MUSHOLLA AL-IKHLAS
// ============================================

// Update Waktu Zona Indonesia
function updateTime() {
  const now = new Date();
  
  // Format: HH:MM:SS
  const formatTime = (date) => {
    return date.toISOString().substr(11, 8);
  };
  
  // WIB (UTC+7)
  const wibTime = new Date(now.getTime() + (7 * 60 * 60 * 1000));
  document.getElementById('wib').textContent = formatTime(wibTime);
  
  // WITA (UTC+8)
  const witaTime = new Date(now.getTime() + (8 * 60 * 60 * 1000));
  document.getElementById('wita').textContent = formatTime(witaTime);
  
  // WIT (UTC+9)
  const witTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));
  document.getElementById('wit').textContent = formatTime(witTime);
}

// Update waktu setiap detik
setInterval(updateTime, 1000);
updateTime(); // Panggil pertama kali

// Audio Control
function toggleAudio() {
  const audio = document.getElementById('audioPlayer');
  const floatBtn = document.querySelector('.audio-float');
  
  if (audio.paused) {
    audio.play();
    floatBtn.innerHTML = '🔊';
    floatBtn.style.background = 'var(--gradient-button-hover)';
  } else {
    audio.pause();
    floatBtn.innerHTML = '🔇';
    floatBtn.style.background = 'var(--gradient-button-primary)';
  }
}

// Filter Galeri
function filterGaleri(category) {
  const buttons = document.querySelectorAll('.filter button');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  // Implementasi logika filter sesuai kebutuhan
  console.log('Filter kategori:', category);
  // Tambahkan logika filter gambar di sini
}

// Initialize saat DOM siap
document.addEventListener('DOMContentLoaded', function() {
  // Tambahkan data-label untuk jam
  const timeSpans = document.querySelectorAll('.time-zone span');
  const labels = ['WIB', 'WITA', 'WIT'];
  timeSpans.forEach((span, index) => {
    span.setAttribute('data-label', labels[index]);
  });
  
  // Inisialisasi Intersection Observer untuk animasi scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '50px'
  });
  
  // Observasi semua elemen yang perlu animasi
  document.querySelectorAll('.card, .info-item, #jadwalList li, .bg-white').forEach(el => {
    observer.observe(el);
  });
  
  // Tambah class 3D untuk elemen tertentu
  document.querySelectorAll('.card, #jadwalList li, .info-item, .bg-white').forEach(el => {
    el.classList.add('card-3d');
  });
  
  document.querySelectorAll('.btn, .filter button, .map-btn a').forEach(el => {
    el.classList.add('btn-3d');
  });
  
  document.querySelectorAll('#fasilitas .w-12.h-12').forEach(el => {
    el.classList.add('clock-3d');
  });
  
  // Create 3D particles untuk background
  function createParticles() {
    const sections = document.querySelectorAll('.hero, #jadwalSholat, #pengumuman');
    
    sections.forEach(section => {
      const particlesContainer = document.createElement('div');
      particlesContainer.className = 'particles-3d';
      section.appendChild(particlesContainer);
      
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-3d';
        
        const size = Math.random() * 6 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.opacity = Math.random() * 0.3 + 0.1;
        
        // Warna particle berdasarkan section
        if (section.id === 'jadwalSholat') {
          particle.style.background = 'var(--gradient-sholat)';
        } else if (section.id === 'pengumuman') {
          particle.style.background = 'var(--gradient-green-gold)';
        } else {
          particle.style.background = 'var(--gradient-button-primary)';
        }
        
        particlesContainer.appendChild(particle);
      }
    });
  }
  
  createParticles();
  
  // Hover effect untuk social media
  document.querySelectorAll('.sosmed-grid a').forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.classList.add('neon-glow');
    });
    
    link.addEventListener('mouseleave', function() {
      this.classList.remove('neon-glow');
    });
  });
  
  // Auto-hide top bar on scroll down
  let lastScrollTop = 0;
  const topBar = document.querySelector('.top-bar');
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
      // Scroll down
      topBar.style.transform = 'translateY(-100%)';
    } else {
      // Scroll up
      topBar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Smooth scroll untuk anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Add ripple effect untuk buttons
  document.querySelectorAll('.btn, .filter button, .map-btn a, .sosmed-grid a').forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        width: 100px;
        height: 100px;
        top: ${y - 50}px;
        left: ${x - 50}px;
        pointer-events: none;
      `;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
  
  // Add CSS untuk ripple animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .animate-in {
      animation: fadeInUp 0.8s ease forwards;
    }
  `;
  document.head.appendChild(style);
});

// Export fungsi untuk digunakan di global scope
window.toggleAudio = toggleAudio;
window.filterGaleri = filterGaleri;

/* =======================
   PENGUMUMAN
======================= */
fetch("http://localhost:5000/api/pengumuman")
  .then(res => res.json())
  .then(data => {
    const box = document.getElementById("pengumumanList");
    data.forEach(p => {
      box.innerHTML += `
        <div class="card">
          <h3>${p.judul}</h3>
          <small>${p.tanggal}</small>
          <p>${p.isi}</p>
        </div>
      `;
    });
  });

/* =======================
   GALERI
======================= */
let galeriData = [];

fetch("http://localhost:5000/api/galeri")
  .then(res => res.json())
  .then(data => {
    galeriData = data;
    renderGaleri(data);
  });

function renderGaleri(data) {
  const grid = document.getElementById("galeriGrid");
  grid.innerHTML = "";
  data.forEach(g => {
    grid.innerHTML += `
      <div class="frame" onclick="openFull('${g.file}')">
        <img src="http://localhost:5000/uploads/galeri/${g.file}">
      </div>
    `;
  });
}

function filterGaleri(kat) {
  if (kat === "all") renderGaleri(galeriData);
  else renderGaleri(galeriData.filter(g => g.kategori === kat));
}

function openFull(file) {
  const overlay = document.createElement("div");
  overlay.className = "fullscreen";
  overlay.innerHTML = `
    <img src="http://localhost:5000/uploads/galeri/${file}">
  `;
  overlay.onclick = () => overlay.remove();
  document.body.appendChild(overlay);
}

/* =======================
   AUDIO FLOAT BUTTON
======================= */
const audio = document.getElementById("bgAudio");
let playing = false;

function toggleAudio() {
  if (!playing) {
    audio.play();
    playing = true;
  } else {
    audio.pause();
    playing = false;
  }
}

// Create particles background
function createParticles() {
  const container = document.createElement('div');
  container.className = 'particles-container';
  document.body.appendChild(container);
  
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 5 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    
    container.appendChild(particle);
  }
}

window.addEventListener('DOMContentLoaded', createParticles);