// My Little Geniuses — Main JS
(function() {
    'use strict';

    // Mobile Navigation
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');

    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            const open = menu.classList.toggle('active');
            toggle.setAttribute('aria-expanded', open);
        });

        menu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                menu.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                menu.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.focus();
            }
        });
    }

    // Header shadow on scroll
    var header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', function() {
            header.style.boxShadow = window.scrollY > 10
                ? '0 2px 20px rgba(0,0,0,0.08)'
                : 'none';
        }, { passive: true });
    }

    // Contact form (Formspree)
    var form = document.getElementById('contact-form');
    var success = document.getElementById('form-success');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(function(res) {
                if (res.ok) {
                    form.style.display = 'none';
                    success.hidden = false;
                } else {
                    alert('Something went wrong. Please email us directly at MyLittleGeniusesDaycare@gmail.com');
                }
            }).catch(function() {
                alert('Something went wrong. Please email us directly at MyLittleGeniusesDaycare@gmail.com');
            });
        });
    }
})();
