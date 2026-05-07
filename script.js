document.addEventListener('DOMContentLoaded', function () {

    /* ─── Mobile Menu Toggle ─── */
    const menuToggle = document.getElementById('mobile-menu-icon');
    const navMenu = document.querySelector('.nav');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function (e) {
            e.preventDefault();
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') ? '&times;' : '&#9776;';
        });

        /* Close menu when a nav link is clicked */
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '&#9776;';
            });
        });
    }

    /* ─── FAQ Accordion ─── */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            /* Close all other open items */
            faqItems.forEach(function (otherItem) {
                otherItem.classList.remove('active');
            });

            /* Toggle the clicked item */
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* ─── Modal (Gallery) ─── */
    window.openModal = function (src) {
        document.getElementById('modalImg').src = src;
        document.getElementById('imageModal').style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function () {
        document.getElementById('imageModal').style.display = 'none';
        document.body.style.overflow = '';
    };

    /* Close modal on backdrop click */
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });
    }

    /* ─── Scroll: Sticky header shadow boost ─── */
    window.addEventListener('scroll', function () {
        const header = document.querySelector('.header');
        if (header) {
            header.style.boxShadow = window.scrollY > 50
                ? '0 4px 20px rgba(0,0,0,0.15)'
                : '0 4px 15px rgba(0,0,0,0.1)';
        }
    });

});