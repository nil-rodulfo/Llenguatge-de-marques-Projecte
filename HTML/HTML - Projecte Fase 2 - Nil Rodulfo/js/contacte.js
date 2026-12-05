// Validació del formulari de contacte (contacte.html).
const formulari = document.querySelector("#formulariContacte");
const saltLinia = document.createElement("br")
saltLinia.classList.add("formError")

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
  if (motiuConsulta.value == "") {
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

  if (!opcioEscollida) {
    const error_metode = document.createElement("span");
    error_metode.classList.add("formError")
    error_metode.textContent = "S'ha de seleccionar un mètode de contacte.";

    caixaMetode.after(error_metode);
    caixaMetode.after(saltLinia.cloneNode())

    valid = false
  }

  const missatge = document.querySelector("#missatge")

  if (missatge.value.trim() == "") {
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
    formulari.reset();
  }
});