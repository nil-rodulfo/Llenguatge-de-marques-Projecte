
// Dades del catàleg: un objecte per producte.
const PRODUCTES = [
  {
    id: "flipper-zero",
    titol: "Flipper Zero",
    genere: "Electrònica",
    caracteristiques: ["Multieina portàtil", "RFID", "NFC", "GPIO"],
    preu: 199.99,
    valoracio: 4.8,
    estoc: 10,
    imatge: "img/flipper.png",
    url: "https://flipperzero.one/",
    descripcio: "Dispositiu multifuncional per a hackers. RFID, infrarojos, GPIO i tot el necessari."
  },
  {
    id: "arduino-uno",
    titol: "Arduino Uno",
    genere: "Electrònica",
    caracteristiques: ["Placa de desenvolupament", "Microcontrolador", "Entrades/sortides digitals"],
    preu: 499.99,
    valoracio: 4.8,
    estoc: 5,
    imatge: "img/arduino.png",
    url: "https://www.arduino.cc/",
    descripcio: "Placa electrònica programable ideal per crear projectes de robòtica, automatització i electrònica."
  },
  {
    id: "modul-gps",
    titol: "Mòdul GPS",
    genere: "Accesoris",
    caracteristiques: ["Geolocalització", "Navegació", "Posicionament per satèl·lit"],
    preu: 299.99,
    valoracio: 3.9,
    estoc: 3,
    imatge: "img/gps.jpg",
    url: "https://ca.wikipedia.org/wiki/Sistema_de_posicionament_global",
    descripcio: "Mòdul GPS per obtenir dades de localització i integrar sistemes de navegació en projectes electrònics. Característica destacada: Compatible amb múltiples dispositius."
  },
  {
    id: "esp32-devkit",
    titol: "ESP32 DevKit",
    genere: "Electrònica",
    caracteristiques: ["Wi-Fi", "Bluetooth", "Microcontrolador integrat"],
    preu: 59.99,
    valoracio: 4.7,
    estoc: 0,
    imatge: "img/esp32.jpg",
    url: "https://www.espressif.com/",
    descripcio: "Placa de desenvolupament ideal per a projectes IoT, domòtica i sistemes electrònics connectats."
  },
  {
    id: "kit-robotica-educativa",
    titol: "Kit Robòtica Educativa",
    genere: "Electrònica",
    caracteristiques: ["Peces de muntatge", "Motors", "Components electrònics"],
    preu: 29.99,
    valoracio: 4.5,
    estoc: 3,
    imatge: "img/kitrobotica.jpg",
    url: "https://ca.wikipedia.org/wiki/Rob%C3%B2tica",
    descripcio: "Kit educatiu per aprendre els conceptes bàsics de robòtica, programació i electrònica."
  },
  {
    id: "kit-cablejat-electronic",
    titol: "Kit de cablejat electrònic",
    genere: "Accesoris",
    caracteristiques: ["Cables", "Connectors", "Accessoris per a circuits electrònics"],
    preu: 89.99,
    valoracio: 4.8,
    estoc: 12,
    imatge: "img/kitcables.jpg",
    url: "https://ca.wikipedia.org/wiki/Circuit_electr%C3%B2nic",
    descripcio: "Kit de cablejat amb diferents components per connectar i muntar circuits electrònics. Característica destacada: Compatible amb múltiples dispositius."
  },
  {
    id: "raspberry-pi-5",
    titol: "Raspberry Pi 5",
    genere: "Electrònica",
    caracteristiques: ["Miniordinador", "Processador potent", "Connectivitat múltiple"],
    preu: 199.99,
    valoracio: 4.8,
    estoc: 10,
    imatge: "img/pi5.jpg",
    url: "https://www.raspberrypi.com/products/raspberry-pi-5/",
    descripcio: "Ordinador de mida reduïda ideal per a projectes de programació, servidors i automatització."
  },
  {
    id: "teclat-rgb",
    titol: "Teclat RGB",
    genere: "Perifèrics",
    caracteristiques: ["Il·luminació RGB", "Tecles ergonòmiques", "Connexió USB"],
    preu: 49.99,
    valoracio: 3.8,
    estoc: 1,
    imatge: "img/teclatrgb.jpg",
    url: "https://ca.wikipedia.org/wiki/Teclat_d%27ordinador",
    descripcio: "Teclat amb il·luminació RGB ideal per escriure, jugar i personalitzar l'escriptori."
  },
  {
    id: "ssd-1tb",
    titol: "SSD 1TB",
    genere: "Dispositius",
    caracteristiques: ["Emmagatzematge d'1 TB", "Alta velocitat de transferència"],
    preu: 129.99,
    valoracio: 2.8,
    estoc: 4,
    imatge: "img/ssd1tb.jpg",
    url: "https://ca.wikipedia.org/wiki/Unitat_d%27estat_s%C3%B2lid",
    descripcio: "Unitat d'emmagatzematge SSD ràpida i eficient per guardar fitxers, programes i documents."
  },
  {
    id: "monitor-24",
    titol: "Monitor 24\"",
    genere: "Dispositius",
    caracteristiques: ["Pantalla de 24 polzades", "Alta qualitat d'imatge"],
    preu: 349.99,
    valoracio: 4.8,
    estoc: 0,
    imatge: "img/monitor.jpg",
    url: "https://ca.wikipedia.org/wiki/Monitor_d%27ordinador",
    descripcio: "Monitor ideal per treballar, estudiar, jugar i gaudir de continguts multimèdia."
  },
  {
    id: "adaptador-usbc",
    titol: "Adaptador USB-C",
    genere: "Perifèrics",
    caracteristiques: ["Connexió USB-C", "Compatibilitat amb diferents dispositius"],
    preu: 119.99,
    valoracio: 4.8,
    estoc: 16,
    imatge: "img/adaptadorusbc.jpg",
    url: "https://www.usb.org/usb-charger-pd",
    descripcio: "Adaptador per ampliar les opcions de connexió i connectar perifèrics a dispositius compatibles."
  },
  {
    id: "bateria-portatil",
    titol: "Bateria portàtil",
    genere: "Accesoris",
    caracteristiques: ["Alimentació portàtil", "Càrrega de dispositius electrònics"],
    preu: 79.99,
    valoracio: 3.4,
    estoc: 13,
    imatge: "img/bateriaportatil.jpg",
    url: "https://ca.wikipedia.org/wiki/Bateria_el%C3%A8ctrica",
    descripcio: "Bateria externa ideal per carregar dispositius electrònics quan no tens accés a una presa de corrent."
  }
];