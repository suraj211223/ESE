document.addEventListener('DOMContentLoaded', () => {
    const whatWeDoLink = document.getElementById('nav-what-we-do');
    const eventsLink = document.getElementById('nav-events');
    const contactLink = document.getElementById('nav-contact');
    const productsLink = document.getElementById('nav-products');

    const whatWeDoSection = document.getElementById('what-we-do');
    const eventsSection = document.getElementById('events');
    const contactSection = document.getElementById('contact');

    if (whatWeDoLink && whatWeDoSection) {
        whatWeDoLink.addEventListener('click', () => {
            whatWeDoSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (eventsLink && eventsSection) {
        eventsLink.addEventListener('click', () => {
            eventsSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (contactLink && contactSection) {
        contactLink.addEventListener('click', () => {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (productsLink) {
        productsLink.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    }
});
