// Modal educativa
const textosModal = [
  "<h3>Nivel Inicial</h3><p>En nuestro Nivel Inicial, los más pequeños se inician en el mundo del aprendizaje con propuestas lúdicas, creativas y afectivas. Un espacio cálido donde aprenden a compartir, jugar y expresarse.</p>",
  "<h3>Nivel Primario</h3><p>Durante la primaria se consolidan las habilidades de lectura, escritura, matemáticas, ciencias y ciudadanía. Se estimula la curiosidad natural y la autonomía de cada alumno.</p>",
  "<h3>Nivel Secundario Técnico</h3><p>En esta etapa, los estudiantes pueden optar por tres orientaciones técnicas: Informática, Turismo o Maestro Mayor de Obra. Nuestra enseñanza los prepara tanto para el mundo laboral como para estudios superiores.</p>",
  "<h3>Actividades Extracurriculares</h3><p>La escuela ofrece talleres de robótica, fútbol, música, danza, viajes educativos, ferias de ciencia, juegos matemáticos y mucho más.</p>"
];

function mostrarInfo(i) {
  document.getElementById("modal-text").innerHTML = textosModal[i];
  document.getElementById("modal").classList.remove("hidden");
}
function cerrarModal() {
  document.getElementById("modal").classList.add("hidden");
}

// Carrusel
const imagenes = ["img1.jpg","img2.jpg","img3.jpg"];
let idx = 0;
function cambiarImagen(dir) {
  idx = (idx + dir + imagenes.length) % imagenes.length;
  actualizarCarrusel();
}
function actualizarCarrusel() {
  document.getElementById("imagen-carrusel").src = imagenes[idx];
  document.querySelectorAll(".indicadores span").forEach((dot, i) => {
    dot.classList.toggle("active", i === idx);
  });
}
function crearIndicadores() {
  const cont = document.getElementById("indicadores");
  imagenes.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.onclick = () => { idx = i; actualizarCarrusel(); };
    cont.appendChild(dot);
  });
}
window.onload = () => {
  crearIndicadores();
  actualizarCarrusel();
};

const noticias = [
  "<h3>Feria de Ciencias 2025</h3><p>Con más de 30 proyectos innovadores, nuestra Feria de Ciencias fue un evento destacado. Alumnos de todas las orientaciones demostraron su creatividad, conocimientos y compromiso.</p>",
  "<h3>Viaje a Bariloche</h3><p>Los alumnos de Turismo visitaron parques nacionales, centros turísticos y realizaron prácticas reales de guiado. Una experiencia educativa y personal inolvidable.</p>"
];

function verNoticia(i) {
  document.getElementById("modal-noticia-text").innerHTML = noticias[i];
  document.getElementById("contenido-noticia").classList.remove("hidden");
}

function cerrarNoticia() {
  document.getElementById("contenido-noticia").classList.add("hidden");
}


// Formulario
function validarFormulario() {
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const resp = document.getElementById("respuesta-formulario");

  if (!nombre || !email || !mensaje) {
    resp.textContent = "Por favor completá todos los campos.";
    resp.style.color = "red";
    return false;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    resp.textContent = "El correo electrónico no es válido.";
    resp.style.color = "red";
    return false;
  }
  resp.textContent = "¡Mensaje enviado con éxito! Muchas gracias.";
  resp.style.color = "green";
  document.getElementById("nombre").value = "";
  document.getElementById("email").value = "";
  document.getElementById("mensaje").value = "";
  return false;
}
const testimonios = [
  "“Gracias a la escuela aprendí a programar y hoy estoy estudiando Ingeniería en Sistemas.” – adam montengro, exalumno.",
  "“Mis hijos se sienten felices y motivados todos los días. La calidad humana es excelente.” – María, mamá de 2 alumnos.",
  "“La orientación en Turismo me permitió trabajar en una agencia antes de terminar el colegio.” – Milena, 7°3 año.",
  "“La escuela no solo enseña, también acompaña. ¡Nos sentimos parte de una gran familia!” – Profe ivan gamarra",
];

let idxTestimonio = 0;

function cambiarTestimonio(dir) {
  idxTestimonio = (idxTestimonio + dir + testimonios.length) % testimonios.length;
  document.getElementById("testimonio-texto").textContent = testimonios[idxTestimonio];
}

window.addEventListener("load", () => {
  cambiarTestimonio(0); // Mostrar primero
});
