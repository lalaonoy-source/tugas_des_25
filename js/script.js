// script.js - Interaktivitas untuk Lala Flowers Website

// Fungsi untuk smooth scrolling pada link navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fungsi untuk alert saat tombol "Pesan Sekarang" diklik
document.querySelectorAll('.product-btn').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        alert(`Terima kasih! Anda telah memilih "${productName}". Kami akan menghubungi Anda segera untuk proses pesanan. 🌸`);
    });
});

// Fungsi untuk alert saat tombol "Hubungi Kami Sekarang" diklik
document.querySelector('.cta .btn').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Terima kasih telah menghubungi Lala Flowers! Kami akan merespons dalam 24 jam. 💌');
});

// Fungsi untuk efek animasi tambahan pada kartu produk saat hover (menggunakan JavaScript)
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-20px) scale(1.05)';
        this.style.boxShadow = '0 25px 60px rgba(255, 182, 217, 0.4)';
    });
    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 30px rgba(255, 182, 217, 0.2)';
    });
});

// Fungsi untuk animasi fade-in pada elemen saat scroll (opsional, untuk efek dinamis)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Terapkan observer pada elemen yang ingin dianimasikan saat scroll
document.querySelectorAll('.feature-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
