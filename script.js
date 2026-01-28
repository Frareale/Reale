const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < windowHeight - 100) {
            section.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

const hero = document.querySelector('.hero');

window.addEventListener('load', () => {
    hero.classList.add('animate');
});


const serviceItems = document.querySelectorAll('.service-item');

serviceItems.forEach(item => {
    const title = item.querySelector('.service-title');

    title.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

