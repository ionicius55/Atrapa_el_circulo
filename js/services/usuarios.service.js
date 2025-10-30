// js/services/usuarios.service.js
import { usuariosIniciales } from '../data/usuarios.data.js';
console.log(usuariosIniciales)

// Clave para guardar en localStorage
const CLAVE = 'usuarios';

// === Inicializa usuarios si no existen ===
export function inicializarUsuarios() {
    if (!localStorage.getItem(CLAVE)) {
        localStorage.setItem(CLAVE, JSON.stringify(usuariosIniciales));
    }
}

// === Devuelve todos los usuarios guardados ===
export function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
}

// === Comprueba si el usuario y la contraseña son válidos ===
export function validarUsuario(nick, contraseña) {
    const lista = obtenerUsuarios();
    return lista.find(u => u.nick === nick && u.contraseña === contraseña);
}
