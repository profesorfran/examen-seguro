const startButton = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const examFrame = document.getElementById('exam-frame');

startButton.addEventListener('click', () => {
    // Solicitar pantalla completa
    document.documentElement.requestFullscreen().then(() => {
        // Una vez en pantalla completa, ocultar el botón y mostrar el iframe
        startScreen.style.display = 'none';
        examFrame.style.display = 'block';
    }).catch(err => {
        alert(`Error al intentar entrar en pantalla completa: ${err.message}`);
    });
});

// 1. Detección de cambio de pestaña/ventana
window.addEventListener('blur', () => {
    console.log('¡ALERTA: El usuario ha salido de la pestaña del examen!');
    // Opcional: puedes mostrar una advertencia más visible
    // document.body.innerHTML = '<h1>Has salido de la página del examen. Tu intento puede ser invalidado.</h1>';
});

// 2. Bloqueo de clic derecho
document.addEventListener('contextmenu', event => {
    event.preventDefault();
    console.log('Intento de clic derecho bloqueado.');
});

// 3. Bloqueo de copiar, cortar y pegar
const blockEvent = (event) => {
    event.preventDefault();
    console.log(`Intento de ${event.type} bloqueado.`);
    // Opcional: alertar al usuario
    // alert('Esta acción no está permitida durante el examen.');
};

document.addEventListener('copy', blockEvent);
document.addEventListener('cut', blockEvent);
document.addEventListener('paste', blockEvent);

// Aviso al usuario de que las funciones están restringidas
console.log('Entorno de examen seguro activado. Algunas funciones del navegador están restringidas.');