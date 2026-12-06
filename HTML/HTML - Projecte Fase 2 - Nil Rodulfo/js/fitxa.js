// Fitxa de producte dinàmica (fitxa.html): llegeix ?id=CODI de l'adreça i omple la pàgina.
const idProducte = new URLSearchParams(window.location.search).get("id");
const producte = PRODUCTES.find((element) => element.id === idProducte);
const main = document.querySelector("main")

// Omple la fitxa (imatge, títol, preu, estoc, etc.).
/* A partir de les dades del producte, construirà una fitxa, corresponent al producte */
function ompleFitxa(producte) {
  const article = document.createElement("article")
  article.id = "fitxaProducte"

    const imatge = document.createElement("figure")
      const img = document.createElement("img")
      img.id = "imatgeProducte"
      img.src = producte.imatge
      img.alt = producte.titol

    imatge.appendChild(img)
  
  article.appendChild(imatge)

    const infoProducte = document.createElement("div")
    infoProducte.id = "informacioProducte"
      const titolPreu = document.createElement("h2")
      titolPreu.textContent = producte.titol + " - "

            const spanPreu = document.createElement("span")
      spanPreu.id = "preuFitxa"
      spanPreu.textContent = producte.preu + " €"
      
      titolPreu.appendChild(spanPreu)
    
    infoProducte.appendChild(titolPreu)

      const estocDisponible = document.createElement("p")
      const estocProd = producte.estoc
      estocDisponible.classList.add("estoc-text")

      if (estocProd <= 0) {
        estocDisponible.textContent = "Producte esgotat"
        estocDisponible.classList.add("estoc-esgotat")
      }
      else {
        if (estocProd == 1) {estocDisponible.textContent = "1 unitat restant"}
        else {
          estocDisponible.textContent = estocProd + " unitats restants"}

        if (estocProd >= 5) {
          estocDisponible.classList.add("estoc-normal")
        }
        else if (estocProd > 0) {
          estocDisponible.classList.add("estoc-baix")
        }
      }
      
    infoProducte.appendChild(estocDisponible)
      


      const descripcio = document.createElement("p")
      descripcio.textContent = producte.descripcio
    
    infoProducte.appendChild(descripcio)

      const relleno = document.createElement("p")
      relleno.textContent = "Praesent consectetur purus ac purus vestibulum, eu facilisis dolor bibendum. Integer dapibus metus ac metus ullamcorper, vel consectetur eros vestibulum. Nam et dictum eros. Donec convallis ullamcorper pharetra. Nam sodales convallis consequat. Nunc vel hendrerit ante. Donec quis pulvinar isi, in tincidunt nibh. Morbi lacinia tristique tellus, vitae vehicula orci tempus eget. Curabitur congue neque pulvinar urna fringilla, eu tincidunt leo elementum. Proin ut nisi felis."

    infoProducte.appendChild(relleno)

      const webExterna = document.createElement("p");

      webExterna.textContent = "Per a més informació, pots visitar la ";

      const enllaç = document.createElement("a");
      enllaç.textContent = "següent web.";
      enllaç.href = producte.url;
      enllaç.target = "_blank";
      enllaç.rel = "noopener noreferrer";

      webExterna.appendChild(enllaç);

    infoProducte.appendChild(webExterna)

  article.appendChild(infoProducte)
  return article
}

// Si el producte existeix en el catàleg, crearà i mostrarà la seva fitxa
if (producte !== undefined) {
  main.appendChild(ompleFitxa(producte));
}
// Si no existeix, mostrarà un missatge indicant que no s'ha trobat el producte
else {
  const noTrobat = document.createElement("h2")
  noTrobat.textContent = "No s'ha trobat el producte que cercaves. "
  noTrobat.id = "producteNoTrobat"

  main.appendChild(noTrobat)
}
