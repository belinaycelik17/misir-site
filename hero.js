const sliders = document.querySelectorAll('.hero-slider img');
let currentSlide = 0;

setInterval(() => {
    sliders[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % sliders.length;
    sliders[currentSlide].classList.add('active');
}, 4000);
