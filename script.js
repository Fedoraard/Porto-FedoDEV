// 1. DARK MODE TOGGLE
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

// 2. MOBILE MENU TOGGLE
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = 'var(--nav-bg)';
    navLinks.style.padding = '20px';
});

// 3. ANIMASI SCROLL (FADE IN)
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// 4. FORM HANDLING (KIRIM EMAIL ASLI)
const contactForm = document.getElementById('contact-form');
const formResult = document.getElementById('form-result');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Tampilan saat loading
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    submitBtn.disabled = true;
    formResult.innerHTML = "Sedang mengirim pesan...";
    formResult.style.color = "#4a90e2";

    const formData = new FormData(contactForm);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            let res = await response.json();
            if (response.status == 200) {
                // Berhasil kirim
                formResult.innerHTML = "Terima kasih! Pesan Anda telah terkirim ke Fedora.";
                formResult.style.color = "#22c55e"; // Hijau sukses
                contactForm.reset();
            } else {
                // Gagal dari server
                formResult.innerHTML = "Gagal: " + res.message;
                formResult.style.color = "#ff4d4d"; // Merah error
            }
        })
        .catch(error => {
            // Gagal koneksi
            formResult.innerHTML = "Terjadi kesalahan koneksi.";
            formResult.style.color = "#ff4d4d";
        })
        .then(function() {
            // Reset tombol
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            // Hilangkan pesan status setelah 5 detik
            setTimeout(() => {
                formResult.innerHTML = "";
            }, 5000);
        });
});