'use strict';

// === IMPORTACIONES ===
import { gameFacil, gameIntermedio, gameDificil } from './services/gameService.js';
import { inicializarUsuarios, validarUsuario } from './services/usuarios.service.js';

// === INICIALIZAR USUARIOS ===
inicializarUsuarios();

// === REFERENCIAS A LAS SECCIONES ===
const loginSection = document.getElementById('login');
const welcomeSection = document.getElementById('welcome');
const gameSection = document.getElementById('game');
const resultsSection = document.getElementById('results');

// === FUNCIÓN PARA MOSTRAR UNA SECCIÓN Y OCULTAR LAS DEMÁS ===
export function showSection(sectionToShow) {
    [loginSection, welcomeSection, gameSection, resultsSection].forEach(section => {
        section.style.display = 'none';
    });
    sectionToShow.style.display = 'block';
}

// === MOSTRAR LOGIN AL CARGAR LA PÁGINA ===
document.addEventListener('DOMContentLoaded', () => {
    showSection(loginSection);
});

// === LOGIN ===
const form = document.querySelector('form');
const usuario = document.getElementById('usuario');
const contraseña = document.getElementById('contraseña');
const mensaje = document.getElementById('mensaje');

// Expresión regular para validar formato de contraseña
const patron = /^[A-Za-z0-9]+$/;

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validar formato de contraseña
    if (!patron.test(contraseña.value)) {
        mensaje.textContent = 'La contraseña solo puede contener letras y números';
        mensaje.style.color = 'red';
        return;
    }

    // Validar usuario desde LocalStorage
    const usuarioValido = validarUsuario(usuario.value, contraseña.value);

    if (usuarioValido) {
        mensaje.textContent = 'Inicio de sesión correcto';
        mensaje.style.color = 'green';
        showSection(welcomeSection);
    } else {
        mensaje.textContent = 'Usuario o contraseña incorrectos';
        mensaje.style.color = 'red';
    }
});

// === DISPLAY WELCOME ===
const nivel = document.getElementById('Nivel');
const button = document.getElementById('btnComenzar');
let nivelSeleccionado;

// Al pulsar "Comenzar", mostramos el juego y llamamos a la función correspondiente
button.addEventListener('click', () => {
    nivelSeleccionado = nivel.value;
    showSection(gameSection);
    document.getElementById('nivelActual').textContent = 'Nivel: ' + nivelSeleccionado;

    if (nivelSeleccionado === 'principiante') {
        gameFacil();
    } else if (nivelSeleccionado === 'intermedio') {
        gameIntermedio();
    } else {
        gameDificil();
    }
});
