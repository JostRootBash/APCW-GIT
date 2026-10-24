// Utilidades compartidas: almacenamiento, sesion y presentacion.
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const DB = {
    get(clave, defecto) {
        try { return JSON.parse(localStorage.getItem('uleam_' + clave)) ?? defecto; }
        catch { return defecto; }
    },
    set(clave, valor) { localStorage.setItem('uleam_' + clave, JSON.stringify(valor)); }
};

if (!localStorage.getItem('uleam_publicaciones')) DB.set('publicaciones', SEED_PUBLICATIONS);
if (!localStorage.getItem('uleam_investigadores')) DB.set('investigadores', SEED_RESEARCHERS);
const pubs = () => DB.get('publicaciones', []);
const researchers = () => DB.get('investigadores', []);
const user = () => DB.get('sesion', null);
function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
}

function fmt(fecha) {
    if (!fecha) return 'Sin fecha';
    const partes = fecha.split('-');
    return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : fecha;
}

function badge(estado) {
    const clase = estado === 'En revisión' ? 'revision' : estado === 'Observada' || estado === 'Inactivo' ? 'observada' : '';
    return `<span class="pill ${clase}">● ${esc(estado)}</span>`;
}

function toast(mensaje) {
    const elemento = document.createElement('div');
    elemento.className = 'toast';
    elemento.textContent = mensaje;
    document.body.append(elemento);
    setTimeout(() => elemento.remove(), 3200);
}

function bars(valores, etiquetas) {
    const maximo = Math.max(1, ...valores);
    return valores.map((valor, i) => `<div class="bar-unit"><b>${valor}</b><div class="bar" style="height:${Math.max(5, valor / maximo * 175)}px"></div><small>${etiquetas[i]}</small></div>`).join('');
}

function logout() {
    DB.set('sesion', null);
    document.cookie = 'uleam_recordar=;max-age=0;path=/';
    location.href = '../index.html';
}

function prepareLayout() {
    const sesion = user();
    if (!sesion) { location.replace('../index.html'); return false; }
    $$('.session-name').forEach(el => el.textContent = `${sesion.nombres} ${sesion.apellidos || ''}`);
    $$('.session-role').forEach(el => el.textContent = sesion.vinculacion || 'Investigador/a');
    $$('.session-avatar').forEach(el => el.textContent = (sesion.nombres?.[0] || '') + (sesion.apellidos?.[0] || ''));
    const salir = document.getElementById('logout');
    const menu = document.getElementById('menu');

    if (salir) {
        salir.addEventListener('click', function (evento) {
            evento.preventDefault();
            logout();
        });
    }

    if (menu) {
        menu.addEventListener('click', function () {
            document.getElementById('sidebar').classList.toggle('open');
        });
    }
    return true;
}
