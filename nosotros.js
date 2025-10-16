function mostrarDato() {
  // Busca el párrafo con id="dato"
  var dato = document.getElementById("dato");

  // Si está oculto, lo muestra; si ya está visible, lo oculta
  if (dato.style.display === "none") {
    dato.style.display = "block";
  } else {
    dato.style.display = "none";
  }
}