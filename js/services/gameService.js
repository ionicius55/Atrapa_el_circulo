// ===IMPORTACION DEL SHOWsECTION===
import { showSection } from '../main.js';

// === VARIABLES GLOBALES DEL JUEGO ===
let puntos = 0;
let tiempoRestante = 30;

// === FUNCIONES PÚBLICAS (EXPORTADAS) ===
export function gameFacil() {
    iniciarJuego(60); // círculos grandes, lentos
}

export function gameIntermedio() {
    iniciarJuego(40); // tamaño medio
}

export function gameDificil() {
    iniciarJuego(25); // círculos pequeños
}

// === FUNCIÓN PRINCIPAL DE INICIO DE JUEGO ===
function iniciarJuego(tamaño) {
    const tiempo = document.getElementById('tiempo');
    const puntuacion = document.getElementById('puntuacion');
    const areaJuego = document.getElementById('area-juego');

    // Reiniciar variables
    puntos = 0;
    tiempoRestante = 30;
    actualizarPuntuacion(puntuacion);
    iniciarTemporizador(tiempo);
    crearCirculo(areaJuego, tamaño, puntuacion);
}

// === CREAR UN NUEVO CÍRCULO ===
function crearCirculo(areaJuego, tamaño, puntuacion) {
    const circulo = document.createElement('div');
    circulo.classList.add('circulo');
    circulo.style.width = `${tamaño}px`;
    circulo.style.height = `${tamaño}px`;

    // Posición aleatoria dentro del área
    const x = Math.random() * (areaJuego.clientWidth - tamaño);
    const y = Math.random() * (areaJuego.clientHeight - tamaño);
    circulo.style.left = `${x}px`;
    circulo.style.top = `${y}px`;

    // Cuando el jugador hace clic
    circulo.addEventListener('click', () => {
        puntos++;
        actualizarPuntuacion(puntuacion);
        circulo.remove();
        crearCirculo(areaJuego, tamaño, puntuacion);
    });

    areaJuego.appendChild(circulo);
}

// === ACTUALIZAR PUNTUACIÓN EN PANTALLA ===
function actualizarPuntuacion(puntuacion) {
    puntuacion.textContent = 'Puntuación: ' + puntos;
}

// === INICIAR EL TEMPORIZADOR ===
function iniciarTemporizador(tiempo) {
    const intervalo = setInterval(() => {
        tiempoRestante--;
        tiempo.textContent = 'Tiempo: ' + tiempoRestante;

        if (tiempoRestante <= 0) {
            clearInterval(intervalo);
            finalizarJuego();
        }
    }, 1000);
}

// === FINALIZAR JUEGO ===
function finalizarJuego() {
    const mensajeResultado = document.getElementById('mensajeResultado');
    const btnReiniciar = document.getElementById('btnReiniciar');
    const btnSalir = document.getElementById('btnSalir');

    // Mostrar los puntos
    mensajeResultado.textContent = `Has conseguido ${puntos} puntos en ${30 - tiempoRestante} segundos.`;

    // Mostrar la pantalla de resultados
    const resultsSection = document.getElementById('results');
    showSection(resultsSection);

    // Configurar botones
    btnReiniciar.onclick = () => {
        showSection(document.getElementById('welcome'));
    };

    btnSalir.onclick = () => {
        showSection(document.getElementById('login'));
    };
}

