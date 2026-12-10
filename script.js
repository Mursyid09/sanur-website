// Navigasi mobile, progress halaman, animasi saat scroll, dan tombol kembali ke atas.
const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');
const backToTop = document.getElementById('backToTop');
const scrollProgress = document.getElementById('scrollProgress');

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

function updatePageControls() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  backToTop.classList.toggle('show', window.scrollY > 450);
}
window.addEventListener('scroll', updatePageControls, { passive: true });
updatePageControls();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Elemen muncul perlahan ketika masuk ke layar.
const revealTargets = document.querySelectorAll(
  '.about-copy, .about-image, .documentation-image, .documentation-note, .statement-card'
);
revealTargets.forEach(element => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('visible'));
}


// SLIDESHOW DOKUMENTASI SANUR

const sliderTrack = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sliderDots = document.getElementById("sliderDots");
const photoCounter = document.getElementById("photoCounter");

let currentSlide = 0;
const totalSlides = slides.length;

let startX = 0;
let endX = 0;

// Membuat titik navigasi otomatis
slides.forEach((slide, index) => {
  const dot = document.createElement("button");

  dot.setAttribute("aria-label", `Lihat foto ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
  });

  sliderDots.appendChild(dot);
});

const dots = sliderDots.querySelectorAll("button");

// Menampilkan foto
function showSlide(index) {

  currentSlide = (index + totalSlides) % totalSlides;

  sliderTrack.style.transform =
    `translateX(-${currentSlide * 100}%)`;

  // Mengaktifkan titik navigasi
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  // Mengubah nomor foto
  photoCounter.textContent =
    `${String(currentSlide + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;
}

// Tombol berikutnya
nextBtn.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

// Tombol sebelumnya
prevBtn.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

// Swipe pada layar HP
sliderTrack.addEventListener("touchstart", (event) => {
  startX = event.touches[0].clientX;
}, { passive: true });

sliderTrack.addEventListener("touchend", (event) => {
  endX = event.changedTouches[0].clientX;

  const difference = startX - endX;

  if (Math.abs(difference) > 50) {
    if (difference > 0) {
      showSlide(currentSlide + 1);
    } else {
      showSlide(currentSlide - 1);
    }
  }
}, { passive: true });

// Tampilkan foto pertama
showSlide(0);

// CONTACT POPUP

const contactToggle = document.getElementById("contactToggle");
const contactPopup = document.getElementById("contactPopup");
const contactClose = document.getElementById("contactClose");

contactToggle.addEventListener("click", () => {
  contactPopup.classList.add("active");
});

contactClose.addEventListener("click", () => {
  contactPopup.classList.remove("active");
});

// Tutup popup jika area luar kotak diklik
contactPopup.addEventListener("click", (e) => {
  if (e.target === contactPopup) {
    contactPopup.classList.remove("active");
  }
});

// Tutup popup dengan tombol Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    contactPopup.classList.remove("active");
  }
});
