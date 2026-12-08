const STORAGE_KEY = 'directorio_perfiles_vercel';

const PERFILES_INICIALES = [
  {
    nombre: 'Carlos Mendoza',
    profesion: 'Desarrollador Web',
    edad: 22,
    hobbies: 'Gaming, Guitarra, Basket'
  },
  {
    nombre: 'Ana Morales',
    profesion: 'Diseñadora UX/UI',
    edad: 24,
    hobbies: 'Ilustración, Cine, Viajes'
  }
];

const formulario = document.getElementById('formulario-perfil');
const listaTarjetas = document.getElementById('lista-tarjetas');

function cargarPerfiles() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(PERFILES_INICIALES));
      return [...PERFILES_INICIALES];
    }
    return JSON.parse(guardado);
  } catch (error) {
    return [...PERFILES_INICIALES];
  }
}

function guardarPerfiles(perfiles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(perfiles));
}

function renderizarTarjetas() {
  const perfiles = cargarPerfiles();
  listaTarjetas.innerHTML = '';

  perfiles.forEach((perfil) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';

    const titulo = document.createElement('h3');
    titulo.textContent = perfil.nombre;

    const rol = document.createElement('p');
    rol.className = 'rol';
    rol.textContent = perfil.profesion;

    const edad = document.createElement('p');
    edad.innerHTML = `<strong>Edad:</strong> ${perfil.edad} años`;

    const hobbies = document.createElement('p');
    hobbies.innerHTML = `<strong>Hobbies:</strong> `;
    hobbies.appendChild(document.createTextNode(perfil.hobbies));

    tarjeta.append(titulo, rol, edad, hobbies);
    listaTarjetas.appendChild(tarjeta);
  });
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const profesion = document.getElementById('profesion').value.trim();
  const edad = Number(document.getElementById('edad').value);
  const hobbies = document.getElementById('hobbies').value.trim();

  if (!nombre || !profesion || !edad || !hobbies) {
    return;
  }

  const perfiles = cargarPerfiles();
  perfiles.push({ nombre, profesion, edad, hobbies });
  guardarPerfiles(perfiles);

  formulario.reset();
  renderizarTarjetas();
});

renderizarTarjetas();
