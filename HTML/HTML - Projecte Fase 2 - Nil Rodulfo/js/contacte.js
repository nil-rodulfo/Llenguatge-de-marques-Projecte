// Validació del formulari de contacte (contacte.html).
const formulari = document.querySelector("#formulariContacte");

// Element per salts de línia esborrable
const saltLinia = document.createElement("br")
saltLinia.classList.add("formError")

/* Funció que s'executa quan es clica el botó d'enviar. 
  Verifica si les dades són correctes, mostrant un missatge indicant si no ho són
  Si totes són correctes, treu els resums anteriors ,crida la funció per crear el resum nou
  i el posa a sota seu */
formulari.addEventListener("submit", (event) => {
  event.preventDefault();

  const missatgesError = document.getElementsByClassName("formError");
  while (missatgesError.length > 0) missatgesError[0].remove();
  const requadres = document.getElementsByClassName("requadreError");
  while (requadres.length > 0) requadres[0].classList.remove("requadreError");

  let valid = true

  const nom = document.querySelector("#formName");
  if (nom.value.trim().length < 2) {
    const error_nom = document.createElement("span");
    error_nom.classList.add("formError")
    error_nom.textContent = "El nom ha de tindre més de dos caràcters.";

    nom.after(error_nom);
    nom.after(saltLinia.cloneNode())

    valid = false
  }

  const email = document.querySelector("#email");
  const regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexMail.test(email.value.trim())) {
    const error_mail = document.createElement("span");
    error_mail.classList.add("formError");
    error_mail.textContent = "El format del correu és incorrecte.";

    email.classList.add("requadreError");
    email.after(error_mail);
    email.after(saltLinia.cloneNode())

    valid = false
  }

  const telefon = document.querySelector("#phone");
  const regexTelf = /^(\+[0-9]{1,3} )?[0-9 ]{7,15}$/;
  if (!regexTelf.test(telefon.value.trim())) {
    const error_tlf = document.createElement("span");
    error_tlf.classList.add("formError")
    error_tlf.textContent = "Format del telèfon incorrecte.";

    telefon.after(error_tlf);
    telefon.after(saltLinia.cloneNode())

    valid = false
  }

  const motiuConsulta = document.querySelector("#motiuConsulta")
  if (motiuConsulta.value === "") {
    const error_motiu = document.createElement("span");
    error_motiu.classList.add("formError")
    error_motiu.textContent = "S'ha de seleccionar un motiu.";

    motiuConsulta.after(error_motiu);
    motiuConsulta.after(saltLinia.cloneNode())

    valid = false
  }

  const opcioEscollida = document.querySelector(
  '#metodeContacte input[type="radio"]:checked'
  ) !== null;

  const caixaMetode = document.querySelector("#metodeContacte")

  const quinaOpcio = document.querySelector('input[name="contacte"]:checked').value;


  if (!opcioEscollida) {
    const error_metode = document.createElement("span");
    error_metode.classList.add("formError")
    error_metode.textContent = "S'ha de seleccionar un mètode de contacte.";

    caixaMetode.after(error_metode);
    caixaMetode.after(saltLinia.cloneNode())

    valid = false
  }

  const missatge = document.querySelector("#missatge")

  if (missatge.value.trim() === "") {
    const error_missatge = document.createElement("span");
    error_missatge.classList.add("formError")
    error_missatge.textContent = "El missatge no pot estar buit.";

    missatge.after(error_missatge);
    missatge.after(saltLinia.cloneNode())

    valid = false
  }

  const politicaPrivacitat = document.querySelector("#politicaPrivacitat")
  const labelPolitica = document.querySelector("#labelPolitica")
  if (!politicaPrivacitat.checked) {
    const error_politica = document.createElement("span");
    error_politica.classList.add("formError")
    error_politica.textContent = "S'ha d'acceptar la política de privacitat.";

    labelPolitica.after(error_politica);
    labelPolitica.after(saltLinia.cloneNode())

    valid = false
  }

  if (valid) {
    const resum = crearResum(nom.value.trim(), email.value.trim(), telefon.value.trim(), motiuConsulta.value, quinaOpcio)

    const resums = document.getElementsByClassName("resum");
    while (resums.length > 0) resums[0].remove();

    formulari.after(resum)
    formulari.reset();
  }
});

/* Funció que rep les dades, una vegada verificades, i les formata en un petit resum */
function crearResum(nomCognoms, correu, telefon, motiu, metodeContacte) {
  const resum = document.createElement("section")
  resum.classList.add("resum")

  const titolagraiment = document.createElement("h3")
  titolagraiment.textContent = "Gràcies per contactar-nos"
  resum.appendChild(titolagraiment)

  const dadesIntroduides = document.createElement("ul")
    const liNom = document.createElement("li")
    liNom.textContent = "Nom i cognoms: " + nomCognoms
    dadesIntroduides.appendChild(liNom)

    const liCorreu = document.createElement("li")
    liCorreu.textContent = "Correu electrònic: " + correu
    dadesIntroduides.appendChild(liCorreu)

    const liTelf = document.createElement("li")
    liTelf.textContent = "Telèfon: " + telefon
    dadesIntroduides.appendChild(liTelf)

    const liMotiu = document.createElement("li")
    liMotiu.textContent = "Motiu de consulta: " + motiu
    dadesIntroduides.appendChild(liMotiu)

    const liMetode = document.createElement("li")
    liMetode.textContent = "Mètode de contacte: " + metodeContacte
    dadesIntroduides.appendChild(liMetode)
  
  resum.appendChild(dadesIntroduides)

  const missatgeAgraiment = document.createElement("p")
  missatgeAgraiment.textContent = nomCognoms + ", moltes gràcies per contactar-nos. S'ha rebut el teu missatge i et contactarem de volta tan aviat com puguem."
  resum.appendChild(missatgeAgraiment)

  return resum
}