
// =========================
// SMOOTH SCROLLING NAVIGATION
// =========================

document.querySelectorAll('.nav-links a').forEach(function(link) {

    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});


// =========================
// DISPLAY CURRENT YEAR
// =========================

const yearElement = document.getElementById('year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =========================
// ACTIVE NAVIGATION LINK
// =========================

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveLink() {

    let current = '';

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }

    });

}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();


// =========================
// CONTACT FORM SUBMISSION
// =========================

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');
const sendButton = document.getElementById('sendButton');

if (contactForm) {

    contactForm.addEventListener('submit', async function(event) {

        event.preventDefault();

        sendButton.disabled = true;
        sendButton.textContent = 'Sending...';

        formStatus.textContent = '';

        const formData = new FormData(contactForm);

        try {

            const response = await fetch(
                'https://formsubmit.co/ajax/kumbharvivek.teach@gmail.com',
                {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {

                formStatus.textContent =
                    'Your Message Has Been Sent Successfully!';

                formStatus.style.color = 'green';

                contactForm.reset();

            } else {

                formStatus.textContent =
                    'Message could not be sent. Please try again.';

                formStatus.style.color = 'red';

            }

        } catch (error) {

            formStatus.textContent =
                'Something went wrong. Please try again.';

            formStatus.style.color = 'red';

        }

        sendButton.disabled = false;
        sendButton.textContent = 'Send Message';

    });

}


console.log("Vivek Kumbhar Portfolio Website Loaded Successfully!");
