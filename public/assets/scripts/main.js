const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
const ctaButton = document.getElementById('ctaButton');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

ctaButton.addEventListener('click', () => {
    alert('Gracias por tu interés en SpeakUp VR. Muy pronto podrás practicar tus exposiciones con nuestra solución.');
});