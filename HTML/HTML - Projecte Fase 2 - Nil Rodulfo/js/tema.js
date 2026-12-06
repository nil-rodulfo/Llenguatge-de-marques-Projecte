// Mode clar/fosc: alterna la classe "fosc" a <body>.
const body = document.body;
let mode = true
const botoCanvi = document.getElementById("boto-tema");
const logo = document.getElementById("imatge-titol")

botoCanvi.addEventListener("click", canviarTema)

/* Alterna el tema visual de la pàgina entre fosc i clar. 
   També canvia l'icona que utilitza el botó, de manera que reflecteixi a quinn tema és posarà si es clica*/
function canviarTema() {
    body.classList.toggle("dark-mode");
    mode = !mode;

    if (mode) {
        botoCanvi.textContent = "🌙"
    }
    else {
        botoCanvi.textContent = "☀️"
    }
}