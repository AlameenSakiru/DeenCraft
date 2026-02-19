const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const closeMenu = document.getElementById('close-menu');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // Lock background scroll when menu is open
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
}

menuBtn.addEventListener('click', toggleMenu);
closeMenu.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// Close menu if links are clicked
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', toggleMenu);
});


function startCountdown(targetDate) {
    const countdown = () => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        // Math for time units
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        // Update DOM
        document.getElementById("days").innerText = d < 10 ? "0" + d : d;
        document.getElementById("hours").innerText = h < 10 ? "0" + h : h;
        document.getElementById("minutes").innerText = m < 10 ? "0" + m : m;
        document.getElementById("seconds").innerText = s < 10 ? "0" + s : s;

        if (difference < 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown").innerHTML = "<h3>Offer Expired</h3>";
        }
    };

    const timerInterval = setInterval(countdown, 1000);
}

// Set target date (e.g., 30 days from now)
const target = new Date();
target.setDate(target.getDate() + 30);
startCountdown(target.getTime());

// Add this to your script.js
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

const aboutSection = document.querySelector('.about-container');
// Set initial state
aboutSection.style.opacity = "0";
aboutSection.style.transform = "translateY(50px)";
aboutSection.style.transition = "all 0.8s ease-out";

observer.observe(aboutSection);


