
// MOBILE MENU
const menuToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('nav ul');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    const links = document.querySelectorAll('nav ul li a');

    links.forEach(function(link) {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// ANIMATION ON SCROLL
const elements = document.querySelectorAll('.project-card, .skill');

function showElements() {
    elements.forEach(function(element) {
        const position = element.getBoundingClientRect().top;

        if (position < window.innerHeight - 50) {
            element.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showElements);
showElements();

// PROJECT FILTER
const filterButtons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');

filterButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        const category = button.getAttribute('data-filter');

        projects.forEach(function(project) {
            const projectCategory = project.getAttribute('data-category');

            if (category === 'all' || category === projectCategory) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        });
    });
});

// DARK / LIGHT MODE
const themeButton = document.querySelector('.theme-toggle');

if (themeButton) {
    themeButton.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
    });
}

// TYPING EFFECT
const typedText = document.querySelector('.typed-text');

const texts = [
    "Marzak Hiba",
    "Stagiaire en Développement Digital"
];

let textIndex = 0;
let characterIndex = 0;

function typeEffect() {
    if (typedText) {
        if (characterIndex < texts[textIndex].length) {
            typedText.textContent += texts[textIndex].charAt(characterIndex);
            characterIndex++;

            setTimeout(typeEffect, 100);
        } else {
            setTimeout(function() {
                typedText.textContent = "";
                characterIndex = 0;
                textIndex = (textIndex + 1) % texts.length;
                typeEffect();
            }, 1500);
        }
    }
}

typeEffect();
