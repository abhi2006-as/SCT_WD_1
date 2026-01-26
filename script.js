// 1. Handle Scroll Effect for Header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    // Toggle the 'sticky' class when scroll is greater than 0
    header.classList.toggle('sticky', window.scrollY > 0);
});

// 2. Handle Mobile Menu Toggle
function toggleMenu() {
    const menuToggle = document.querySelector('.toggleMenu');
    const navigation = document.querySelector('.navigation');
    
    menuToggle.classList.toggle('active');
    navigation.classList.toggle('active');
}

// 3. Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.navigation li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const menuToggle = document.querySelector('.toggleMenu');
        const navigation = document.querySelector('.navigation');
        menuToggle.classList.remove('active');
        navigation.classList.remove('active');
    });
});