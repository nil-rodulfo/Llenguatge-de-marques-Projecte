// Catàleg dinàmic, cerca i filtre (index.html). Dades a cataleg.js;

const cataleg = document.getElementsByClassName("catalogo")[0]

// Crea l'<article> corresponent al producte que se li passi, amb totes les dades necessàries
// També li pot donar tres classes diferents depenent de l'estoc (estoc normal, poc estoc o esgotat)
// Que cambiaran la manera en que es veu la targeta
function creaTargeta(producte) {
  const articleProducte = document.createElement("article");
  articleProducte.classList.add("producto");

    const aEnglobador = document.createElement("a");
    aEnglobador.href = "fitxa.html?id=" + producte.id;

      const imatgeTargeta = document.createElement("img");
      imatgeTargeta.src = producte.imatge;
      imatgeTargeta.alt = "Imatge de " + producte.titol
      aEnglobador.appendChild(imatgeTargeta);

      const titolTargeta = document.createElement("h2");
      titolTargeta.classList.add("titol");

        const spanPreu = document.createElement("span");
        spanPreu.classList.add("preu");

        titolTargeta.appendChild(document.createTextNode(`${producte.titol} - `));
        spanPreu.textContent = `${producte.preu} €`;

        titolTargeta.appendChild(spanPreu);
      
      aEnglobador.appendChild(titolTargeta);

      const textTargeta = document.createElement("p");

        const strongCategoria = document.createElement("strong");
        strongCategoria.classList.add("categoria");
        strongCategoria.textContent = producte.genere;

        const spanCaracteristiques = document.createElement("span");
        spanCaracteristiques.classList.add("caracteristiques");
        spanCaracteristiques.textContent = producte.caracteristiques.join(", ");

        const spanValoracio = document.createElement("span");
        spanValoracio.classList.add("valoracio");
        spanValoracio.textContent = `${producte.valoracio}/5 ⭐`;

        textTargeta.appendChild(strongCategoria);
        textTargeta.appendChild(document.createTextNode(" - "));
        textTargeta.appendChild(spanCaracteristiques);
        textTargeta.appendChild(document.createElement("br"));
        textTargeta.appendChild(spanValoracio);

      aEnglobador.appendChild(textTargeta)

      const descripcioTargeta = document.createElement("p")
      descripcioTargeta.classList.add("descripcio");
      descripcioTargeta.textContent = producte.descripcio;
      aEnglobador.appendChild(descripcioTargeta);

      const estoc = document.createElement("p")
      estoc.classList.add("estoc")
      const estocProd = producte.estoc
      if (estocProd <= 0) {
        estoc.textContent = "Esgotat"
      }
      else {
        if (estocProd === 1) {estoc.textContent = "1 unitat restant"}
        else {estoc.textContent = estocProd + " unitats restants"}
      }
      
      aEnglobador.appendChild(estoc)
    
    if (estocProd <= 0) {
      articleProducte.classList.add("esgotat")
    }
    else if (estocProd < 5) {
      articleProducte.classList.add("poc-estoc")
    }
    
    articleProducte.appendChild(aEnglobador);

  return articleProducte;
}

// Quan canvii qualsevol dels filtres, es torna a repintar el catàleg, acord als nous canvis.
const cercaTitol = document.getElementById("cercaTitol");
cercaTitol.addEventListener('input', filtraProductes);
const cercaCategoria = document.getElementById("cercaCategoria");
cercaCategoria.addEventListener('change', filtraProductes);

// Element que s'usarà en cas que no hi hagi productes
const senseProductes = document.createElement("p");
senseProductes.textContent = "No hi ha productes amb aquestes especificacions";

// Per poder afegir elements just a sota seu
const menuCerca = document.getElementById("cerca");

/* Primer, elimina les targetes o missatges ja existents, per començar amb tot buit.
A partir dels dos filtres (titol i categoria), mostra els productes que s'adpatin a aquestes característiques
També mostra el nombre de productes que es mostren, i un missatge alternatiu en cas que no hi hagi. */
function filtraProductes() {
  cataleg.replaceChildren();
  const titolBuscar = cercaTitol.value.toLowerCase();
  let quantitatProductes = 0;
  const categoriaSel = cercaCategoria.value;
  const totesCategories = categoriaSel === "totes";
  
  PRODUCTES.forEach(producte => {
    let titolProducte = producte.titol.toLowerCase();
    if (titolProducte.includes(titolBuscar) && (totesCategories || producte.genere === categoriaSel)) {
      cataleg.appendChild(creaTargeta(producte));
      quantitatProductes++;
    }
  });

  const mostrarQuants = document.createElement("div");
  mostrarQuants.id = "productesTrobats";
  mostrarQuants.textContent = `Mostrant ${quantitatProductes} de 12`;

  const perBorrar = document.getElementById("productesTrobats");
  if (perBorrar !== null) {perBorrar.remove();};
  menuCerca.appendChild(mostrarQuants);

  if (quantitatProductes === 0) {
    cataleg.appendChild(senseProductes);
  }
}

// S'executa únicament en iniciar la pàgina, per emplenar-la amb tots els productes disponibles
filtraProductes();