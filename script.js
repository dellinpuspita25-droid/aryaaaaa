/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // === 4. Logika Scroll Spy (Highlight Active Menu) ===
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.desktop-nav a');

window.addEventListener('scroll', () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Deteksi jika posisi scroll sudah masuk ke area section (dikurangi offset navbar)
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current)) {
            a.classList.add("active");
        }
    });
});
    // === 1. Logika Navbar & Mobile Menu ===

    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const navbar = document.getElementById('navbar');

    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        // Ubah ikon toggle
        menuToggle.textContent = mobileNav.classList.contains('active') ? '✕' : '☰';
    });

    // Tutup menu saat link diklik (di mobile)
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });

    // Navbar Background Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // === 2. Logika Gallery Filtering ===

    const filterButtons = document.querySelectorAll('.filter');
    const photoItems = document.querySelectorAll('.photo-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Hapus 'active' dari semua tombol, tambahkan ke tombol saat ini
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.dataset.category;

            photoItems.forEach(item => {
                const itemCategory = item.dataset.category;

                // Logika Filter
                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.classList.remove('hidden');
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.classList.add('hidden');
                        item.style.display = 'none';
                    }, 500); 
                }
            });
        });
    });

    // === 3. Logika Lightbox (Pop-up Gambar) ===

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.open-lightbox'); 

    // Fungsi untuk membuka Lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            const imgCaption = item.getAttribute('data-caption');

            lightboxImg.src = imgSrc;
            lightboxCaption.textContent = imgCaption;
            lightbox.classList.add('active');
        });
    });
    
    // Fungsi untuk menutup Lightbox (Tombol X)
    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    // Fungsi untuk menutup Lightbox (Klik di luar gambar)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    // Fungsi untuk menutup Lightbox (Tombol ESC)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
        }
    });
});