// ===IMPORTACION DEL SHOWsECTION===
import { showSection } from '../main.js';

// === VARIABLES GLOBALES DEL JUEGO ===
let puntos = 0;
let tiempoRestante = 30;
let intervaloTiempo = null;   // ← necesario para pausar
let enPausa = false;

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
    enPausa = false;
    actualizarPuntuacion(puntuacion);
    iniciarTemporizador(tiempo);
    crearCirculo(areaJuego, tamaño, puntuacion);

    // keydown (barra espaciadora = pausa/reanuda)
    document.addEventListener('keydown', manejarTecla);
}

// === CREAR UN NUEVO CÍRCULO ===
function crearCirculo(areaJuego, tamaño, puntuacion) {
    const circulo = document.createElement('div');
    circulo.classList.add('circulo');
    circulo.style.width = `${tamaño}px`;
    circulo.style.height = `${tamaño}px`;

    const x = Math.random() * (areaJuego.clientWidth - tamaño);
    const y = Math.random() * (areaJuego.clientHeight - tamaño);
    circulo.style.left = `${x}px`;
    circulo.style.top = `${y}px`;

    // mouseover: feedback visual
    circulo.addEventListener('mouseover', () => {
        circulo.style.transform = 'scale(1.15)';
    });
    circulo.addEventListener('mouseout', () => {
        circulo.style.transform = '';
    });

    // 70% simple (click, +1) | 30% doble (dblclick, +2)
    const esDoble = Math.random() < 0.30;
    circulo.classList.add(esDoble ? 'amarillo' : 'verde');

    const capturar = (puntosGanados) => {
        if (enPausa) return;
        puntos += puntosGanados;
        actualizarPuntuacion(puntuacion);
        circulo.remove();
        crearCirculo(areaJuego, tamaño, puntuacion);
    };

    if (esDoble) {
        circulo.addEventListener('dblclick', () => capturar(2));
    } else {
        circulo.addEventListener('click', () => capturar(1));
    }

    areaJuego.appendChild(circulo);
}


// === ACTUALIZAR PUNTUACIÓN EN PANTALLA ===
function actualizarPuntuacion(puntuacion) {
    puntuacion.textContent = 'Puntuación: ' + puntos;
}
// === INICIAR EL TEMPORIZADOR ===
function iniciarTemporizador(tiempo) {
    clearInterval(intervaloTiempo); // limpia si ya había un temporizador activo
    intervaloTiempo = setInterval(() => {
        if (enPausa) return; // si el juego está en pausa, no cuenta
        tiempoRestante--;
        tiempo.textContent = 'Tiempo: ' + tiempoRestante;

        if (tiempoRestante <= 0) {
            clearInterval(intervaloTiempo);
            finalizarJuego();
        }
    }, 1000);
}
// === MANEJAR TECLA (barra espaciadora para pausar/reanudar) ===
function manejarTecla(e) {
    if (e.code !== 'Space') return;
    e.preventDefault();
    const areaJuego = document.getElementById('area-juego');
    const tiempo = document.getElementById('tiempo');

    enPausa = !enPausa;
    areaJuego.style.pointerEvents = enPausa ? 'none' : 'auto';
    if (!enPausa) iniciarTemporizador(tiempo);
}



// === FINALIZAR JUEGO ===
function finalizarJuego() {
    document.removeEventListener('keydown', manejarTecla);
    enPausa = false;
    clearInterval(intervaloTiempo);   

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

