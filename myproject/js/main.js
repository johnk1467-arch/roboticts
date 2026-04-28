document.addEventListener('DOMContentLoaded', () => {
    console.log("RoboWorld Core Systems: Initialized");

    // --- 1. MOBILE MENU TOGGLE ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger) {
        hamburger.onclick = () => {
            navLinks.classList.toggle('active');
            // Change icon between 'bars' and 'X'
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        };
    }

    // --- 2. CATEGORY FILTER LOGIC ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.onclick = () => {
                const filter = btn.getAttribute('data-filter');
                
                // Active Button Styling
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter Animation
                cards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || filter === category) {
                        card.classList.remove('hide');
                    } else {
                        card.classList.add('hide');
                    }
                });
            };
        });
    }

    // --- 3. CONTACT FORM SUBMISSION ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.onsubmit = (e) => {
            e.preventDefault();
            alert("Transmission Sent! Our Robotics Team will analyze your inquiry.");
            contactForm.reset();
        };
    }
});
