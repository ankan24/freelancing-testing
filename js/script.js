// IMAGE SLIDER
const slides = document.querySelectorAll(".slider img");
let index = 0;

if (slides.length > 0) {
    // Ensure the first slide is active
    slides.forEach((s, i) => s.classList.toggle('active', i === 0));

    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 3000);
}


// Custom animated select (for menu filter on mobile)
document.querySelectorAll('.custom-select').forEach(sel => {
    const trigger = sel.querySelector('.select-trigger');
    const optionsBox = sel.querySelector('.options');
    const options = sel.querySelectorAll('.option');

    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        sel.classList.toggle('open');
    });

    options.forEach(opt => {
        opt.addEventListener('click', (ev) => {
            const value = opt.dataset.value || opt.getAttribute('data-value');
            const label = opt.textContent.trim();
            const display = trigger.querySelector('span');
            if (display) display.textContent = label;
            sel.classList.remove('open');
            // call existing filter function
            if (typeof filterMenu === 'function') filterMenu(value);
        });
    });
});

// Close custom selects when clicking outside
document.addEventListener('click', () => {
    document.querySelectorAll('.custom-select.open').forEach(s => s.classList.remove('open'));
});



// DARK MODE (toggle icon + persistence)
const toggle = document.getElementById("darkToggle");
if (toggle) {
    // initialize from localStorage or prefers-color-scheme
    const saved = localStorage.getItem('theme');
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    if (saved === 'light' || (!saved && prefersLight)) {
        document.body.classList.add('light');
        toggle.textContent = '☀️';
    } else {
        document.body.classList.remove('light');
        toggle.textContent = '🌙';
    }

    toggle.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light");
        toggle.textContent = isLight ? '☀️' : '🌙';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

// LOGO CLICK - redirect home
var logo = document.querySelector('.logo');
if (logo) {
    logo.onclick = function() {
        window.location.href = 'index.html';
    };
}

// MOBILE NAV - BARE BONES
var navToggle = document.getElementById('navToggle');
var panel = null;
var overlay = null;

if (navToggle) {
    navToggle.onclick = function() {
        // Create panel on first click
        if (!panel) {
            panel = document.createElement('div');
            panel.className = 'nav-panel';
            var links = document.querySelector('.nav-links');
            if (links) {
                var clone = links.cloneNode(true);
                panel.appendChild(clone);
            }
            document.body.appendChild(panel);
        }
        
        // Create overlay on first click
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'nav-overlay';
            overlay.onclick = function(e) {
                e.stopPropagation();
                closeNav();
            };
            document.body.appendChild(overlay);
        }
        
        // Toggle visibility
        var isVisible = panel.style.display === 'block';
        if (isVisible) {
            closeNav();
        } else {
            openNav();
        }
    };
    
    function openNav() {
        if (panel) panel.style.display = 'block';
        if (overlay) overlay.style.display = 'block';
    }
    
    function closeNav() {
        if (panel) panel.style.display = 'none';
        if (overlay) overlay.style.display = 'none';
    }
    
    // Close menu when a link is clicked
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && panel && panel.contains(e.target)) {
            closeNav();
        }
    });
}





//! Menu---------------------------------------------------------------------
function filterMenu(category) {
    const items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        if(category === "all") {
            item.style.display = "block";
        } else {
            if(item.classList.contains(category)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        }
    });
}


//! Gallery---------------------------------------------------------------------
// LIGHTBOX FUNCTION
const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");

if (galleryImages.length > 0 && lightbox && lightboxImg) {
    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
            // prevent body scroll while lightbox open
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            lightbox.style.display = "none";
            document.body.style.overflow = '';
        });
    }

    lightbox.addEventListener("click", (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
            document.body.style.overflow = '';
        }
    });
}


// ! Contact ----------------------------------------------------------------------
// CONTACT FORM VALIDATION
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const userMessage = document.getElementById("message").value.trim();

        if(name === "" || email === "" || userMessage === ""){
            message.textContent = "Please fill all fields!";
            message.style.color = "red";
        } else {
            message.textContent = "Message sent successfully!";
            message.style.color = "green";
            form.reset();
        }
    });
}




// NOTIFICATION TOAST -----------------------------------------------------
(function(){
    const notifBtn = document.getElementById('notifBtn');
    let toastContainer = document.getElementById('toast-container');

    function ensureContainer() {
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.setAttribute('aria-live', 'polite');
            document.body.appendChild(toastContainer);
        }
        return toastContainer;
    }

    function createToast(msg, duration = 3000) {
        ensureContainer();
        const t = document.createElement('div');
        t.className = 'toast';
        t.textContent = msg;

        t.addEventListener('click', () => {
            t.classList.remove('visible');
            t.addEventListener('transitionend', () => t.remove(), { once: true });
        });

        toastContainer.appendChild(t);
        requestAnimationFrame(() => t.classList.add('visible'));

        setTimeout(() => {
            t.classList.remove('visible');
            t.addEventListener('transitionend', () => t.remove(), { once: true });
        }, duration);
    }

    function showThanks() { createToast('Thanks for visiting'); }

    if (notifBtn) {
        notifBtn.addEventListener('click', showThanks);
    } else {
        // In case script runs before navbar is rendered, delegate clicks
        document.addEventListener('click', function(e){
            const target = e.target;
            if (!target) return;
            if (target.id === 'notifBtn' || (target.closest && target.closest('#notifBtn'))) {
                showThanks();
            }
        });
    }
})();









