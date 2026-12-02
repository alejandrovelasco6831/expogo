// 1. Obtener los elementos del DOM por su ID
const textoContador = document.getElementById("contador");
const botonLike = document.getElementById("btn-like");
const botonReiniciar = document.getElementById("btn-reiniciar");
const tablaBody = document.getElementById("tabla-body");

// Variable para guardar la cantidad de clics (usamos let porque va a cambiar)
let contador = 0;

// Función sencilla para obtener la hora exacta en formato HH:MM:SS
function obtenerHoraActual() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");
  const segundos = String(ahora.getSeconds()).padStart(2, "0");

  return `${horas}:${minutos}:${segundos}`;
}

// 2. Escuchar el evento 'click' del botón principal y manipular el DOM
botonLike.addEventListener("click", () => {
  // Aumentamos el contador en 1
  contador++;

  // Actualizamos el número en la pantalla
  textoContador.textContent = contador;

  // Reto 2: Si supera los 10 clics, cambiamos el color agregando una clase CSS
  if (contador > 10) {
    textoContador.classList.add("supera-diez");
  }

  // Obtenemos la hora exacta del clic
  const horaExacta = obtenerHoraActual();

  // Creamos dinámicamente la fila (<tr>) y las dos celdas (<td>)
  const nuevaFila = document.createElement("tr");
  const celdaNumero = document.createElement("td");
  const celdaHora = document.createElement("td");

  // Llenamos cada celda con su información
  celdaNumero.textContent = contador;
  celdaHora.textContent = horaExacta;

  // Metemos las celdas dentro de la fila
  nuevaFila.appendChild(celdaNumero);
  nuevaFila.appendChild(celdaHora);

  // Agregamos la fila nueva al principio de la tabla para ver el último clic arriba
  tablaBody.insertBefore(nuevaFila, tablaBody.firstChild);
});

// 3. Reto 1: Escuchar el evento 'click' del botón reiniciar
botonReiniciar.addEventListener("click", () => {
  // Volvemos el contador a cero
  contador = 0;
  textoContador.textContent = contador;

  // Quitamos el color rojo por si había pasado de 10 clics
  textoContador.classList.remove("supera-diez");

  // Limpiamos todas las filas de la tabla
  tablaBody.innerHTML = "";
});
