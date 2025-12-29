// template_05liaqe
// service_4fqs2nw
// ERMy19xVtTG07wyGq
let isModalOpen = false;

let contrastToggle = false;

function toggleContrast() {
    contrastToggle = !contrastToggle;
    if (contrastToggle) {
        document.body.classList += ' dark-theme'
    } else {
        document.body.classList.remove('dark-theme')
    }
}


function contact(event) {
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading');
    const success = document.querySelector('.modal__overlay--success');
    loading.classList += ' modal__overlay--visible'

    emailjs
        .sendForm(
            'service_4fqs2nw',
            'template_jcej23i',
            event.target,
            'ERMy19xVtTG07wyGq'
    ).then(() => {
        loading.classList.remove('modal__overlay--visible');
        success.classList += ' modal__overlay--visible'
    }).catch(() => {
        loading.classList.remove('modal__overlay--visible');
        alert(
            'The email service is temporarily unavailable. please contact me directly at jesussavedgr78@gmai.com'
        );
    })
}

function toggleModal() {
    if (isModalOpen === false) {
        isModalOpen = true;
        document.body.classList += ' modal--open';
    } else {
        isModalOpen = false;
        document.body.classList.remove('modal--open');
    }
}



const scaleFactor = 1 / 20;

function moveBackground(event) {
    const shapes = document.querySelectorAll('.shape')
    const x = event.clientX * scaleFactor;
    const y = event.clientY * scaleFactor;

    for (let i = 0; i < shapes.length; ++i) {
        const isOdd = i % 2 !== 0;
        const boolInt = isOdd ? -1 : 1;
        shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`;
    }

}