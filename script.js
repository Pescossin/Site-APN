/* ==========================================================================
   HERO — TYPEWRITER
   ========================================================================== */
const textElement = document.getElementById('typewriter');
const words = ["Profissional", "Posicionada", "Relevante", "Memorável"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 30;
    } else {
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 70;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 700;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', type);

/* ==========================================================================
   HEADER — SCROLL
   ========================================================================== */
window.addEventListener('scroll', function () {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* ==========================================================================
   HEADER — HAMBURGER
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
        });
    });

    document.addEventListener('click', function (e) {
        if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
        }
    });
});

/* ==========================================================================
   CARROSSEL DE SOLUÇÕES — apenas mobile (<= 768px)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
    var BREAKPOINT = 768;

    var track    = document.getElementById('carouselTrack');
    var prevBtn  = document.getElementById('carouselPrev');
    var nextBtn  = document.getElementById('carouselNext');
    var dotsWrap = document.getElementById('carouselDots');

    if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

    // container de clipping = pai direto do track (.carousel-track-container)
    var container = track.parentElement;

    var cards   = Array.prototype.slice.call(track.querySelectorAll('.solution-card'));
    var total   = cards.length;
    var current = 0;
    var active  = false;

    function enable() {
        if (active) return;
        active = true;
        track.style.display    = 'flex';
        track.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        setWidths();
        buildDots();
        goTo(0);
    }

    function disable() {
        if (!active) return;
        active = false;
        track.style.display    = '';
        track.style.transform  = '';
        track.style.transition = '';
        cards.forEach(function (c) {
            c.style.minWidth = '';
            c.style.maxWidth = '';
        });
        dotsWrap.innerHTML = '';
        current = 0;
    }

    function setWidths() {
        var w = container.offsetWidth;
        cards.forEach(function (c) {
            c.style.minWidth = w + 'px';
            c.style.maxWidth = w + 'px';
        });
    }

    function buildDots() {
        dotsWrap.innerHTML = '';
        cards.forEach(function (_, i) {
            var dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', 'Slide ' + (i + 1));
            dot.addEventListener('click', (function (idx) {
                return function () { goTo(idx); };
            })(i));
            dotsWrap.appendChild(dot);
        });
    }

    function updateDots() {
        dotsWrap.querySelectorAll('.carousel-dot').forEach(function (d, i) {
            d.classList.toggle('active', i === current);
        });
    }

    function goTo(index) {
        current = Math.max(0, Math.min(index, total - 1));
        var w = container.offsetWidth;
        track.style.transform = 'translateX(-' + (current * w) + 'px)';
        prevBtn.disabled = (current === 0);
        nextBtn.disabled = (current === total - 1);
        updateDots();
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });

    var startX = 0;
    track.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
        var diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
    });

    function check() {
        if (window.innerWidth <= BREAKPOINT) {
            enable();
        } else {
            disable();
        }
    }

    window.addEventListener('resize', function () {
        if (active) { setWidths(); goTo(current); }
        check();
    });

    check();
});