const mensajes = [
    { texto: "Gracias ma, porque si no fuera por ti no estuviera aca. ", imagen: "Imgs/1.jpeg" },
    { texto: "Gracias por cada trasnochada ayudandome. ", imagen: "Imgs/2.jpeg" },
    { texto: "Por cada dibujo de artistica que me hiciste. ", imagen: "Imgs/3.jpg" },
    { texto: "Por cada regaño que aunque por el momento no me gustaban, fueron de ayuda para seguir adelante.", imagen: "Imgs/4.jpg" },
    { texto: "Por cada regalo que aunque por ratos no me los merecia, me los dabas. ", imagen: "Imgs/5.jpg" },
    { texto: "Por cada experiencia que pude experimentar gracias a tus esfuerzos", imagen: "Imgs/6.jpg" },
    { texto: "Por cada sacrificio que hiciste por darme cosaas a mi ", imagen: "Imgs/8.jpg" },
    { texto: "Por cada comida que me hiciste", imagen: "Imgs/9.jpg" },
    { texto: "Y por todo esto estoy aqui a un dia de mi graduacion", imagen: "Imgs/11.jpg" },
    { texto: "", video: "Videos/Video.mp4" }
];

let indiceMensaje = 0;

const tarjeta = document.getElementById('tarjeta');
const mensajeElemento = document.getElementById('mensaje');
const imagenElemento = document.getElementById('imagen');
const videoElemento = document.getElementById('video');
const boton = document.getElementById('mostrarMensajes');

function mostrarMedia(actual) {
    mensajeElemento.textContent = actual.texto;
    videoElemento.pause();

    if (actual.video) {
        videoElemento.src = actual.video;
        videoElemento.hidden = false;
        imagenElemento.hidden = true;
    } else {
        imagenElemento.src = actual.imagen;
        imagenElemento.hidden = false;
        videoElemento.hidden = true;
    }
}


boton.addEventListener('click', function () {
    indiceMensaje = (indiceMensaje + 1) % mensajes.length;
    const actual = mensajes[indiceMensaje];

    tarjeta.classList.add('oculta');
    setTimeout(function () {
        mostrarMedia(actual);
        tarjeta.classList.remove('oculta');
    }, 300);
});

const emojisCorazon = ['❤️', '💖', '💕', '💗', '💓', '💘'];

function lanzarCorazones(boton) {
    const rect = boton.getBoundingClientRect();
    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const corazon = document.createElement('span');
        corazon.className = 'corazon-volador';
        corazon.textContent = emojisCorazon[Math.floor(Math.random() * emojisCorazon.length)];
        corazon.style.left = (centroX + (Math.random() * 40 - 20)) + 'px';
        corazon.style.top = centroY + 'px';
        corazon.style.fontSize = (18 + Math.random() * 22) + 'px';
        corazon.style.setProperty('--desvio', (Math.random() * 160 - 80) + 'px');
        corazon.style.animationDelay = (Math.random() * 0.4) + 's';
        corazon.addEventListener('animationend', function () {
            corazon.remove();
        });
        document.body.appendChild(corazon);
    }
}

document.getElementById('btnIzquierdo').addEventListener('click', function () {
    lanzarCorazones(this);
});

document.getElementById('btnDerecho').addEventListener('click', function () {
    lanzarCorazones(this);
});