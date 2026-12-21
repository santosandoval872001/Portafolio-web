const boton = document.getElementById("tema");
const raiz = document.documentElement;

if (localStorage.getItem("tema") === "claro"){ 
  raiz.dataset.tema = "claro";
  boton.textContent = "🌙";
}

boton.addEventListener("click", () => {
  const eraClaro = raiz.dataset.tema === "claro";
  raiz.dataset.tema = eraClaro ? "oscuro" : "claro";
  boton.textContent = eraClaro ? "🌞" : "🌙";
  localStorage.setItem("tema", raiz.dataset.tema);
});