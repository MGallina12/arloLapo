"use strict";

// Variables lunettes, visage, rideaux etc.
let verre = 216;
let contour = 243;
let pontAX = 486;
let pontBX = 594;
let pontFin = 688;
let pontDebut = 378;
let leftEyeX = 303;
let rightEyeX = 776;
let eyeY = 473;
let SGX, SDX, SY;
let offsetEyebrow = 0;
let offsetEyebrowD = 0;

let curtainLeftX = 0;
let curtainRightX = 540;
let openingCurtains = false;
let showStartScreen = true;
let isFrowned = false;

let circles = [];
let lifespan = 100;

// --- Gestion du timer d'inactivité ---
// Durée d'inactivité avant reset automatique (5 minutes)
const RESET_DELAY = 300000; // 300 000 ms = 5 minutes

// Timestamp du dernier événement (clic, touche, mouvement souris)
let lastInteractionTime = 0;

// ========== CLASSE CERCLE ==========
class Circle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(60, 80);
    this.color = color(random(["#404934", "#666D4B"]));
    this.age = 0;
  }

  update() {
    this.age++;
    this.size *= 0.99;
    this.color.setAlpha(map(this.age, 0, lifespan, 255, 0));
    if (random() < 0.01 && this.age < lifespan / 2) {
      circles.push(new Circle(this.x + random(-5, 5), this.y + random(-5, 5)));
    }
  }

  show() {
    noStroke();
    fill(this.color);
    ellipse(this.x, this.y, this.size);
  }
}

// ========== SETUP ==========
function setup() {
  createCanvas(1080, 1080);
  SGX = width / 2 - 150;
  SDX = width / 2 + 150;
  SY = height / 2 - 250;

  // Initialiser le temps d'interaction à la création
  lastInteractionTime = millis();


  let cnv = createCanvas(1080, 1080);
  cnv.parent('canvas-container');
  // ... reste de ton setup


}

// ========== AFFICHAGE RIDEAUX ==========
function displayCurtains() {
  background("#C09874");

  noStroke();
  fill(50, 10, 10);
  rect(curtainLeftX, 0, width / 2, height);
  rect(curtainRightX, 0, width / 2, height);

  if (openingCurtains) {
    if (curtainLeftX > -width / 2) {
      curtainLeftX -= 20;
      curtainRightX += 20;
    } else {
      showStartScreen = false;
    }
  }

}

// ========== DESSIN PRINCIPAL ==========
function draw() {
  background("#C09874");

  // Vérifier si on est sur l'écran de démarrage (rideaux fermés)
  if (showStartScreen) {
    displayCurtains();
    return; // On ne continue pas le reste du dessin
  }

  // Ajouter des bulles à la position de la souris
  circles.push(new Circle(mouseX, mouseY));

  // Mettre à jour et afficher toutes les bulles
  for (let i = circles.length - 1; i >= 0; i--) {
    circles[i].update();
    circles[i].show();

    // Supprimer les bulles trop vieilles
    if (circles[i].age > lifespan) {
      circles.splice(i, 1);
    }
  }

  // Dessiner les lunettes et la moustache
  drawGlassesAndMustache();

  // Dessiner les sourcils en fonction de l'état "froncé"
  drawEyebrows();

  // Gérer l'animation des sourcils froncés
  if (isFrowned) {
    if (offsetEyebrow < 48) {
      offsetEyebrow += 1;
      offsetEyebrowD += 0.4;
    }
  } else {
    if (offsetEyebrow > 0) {
      offsetEyebrow -= 1;
      offsetEyebrowD -= 0.4;
    }
  }

  // --- Vérification du timer d'inactivité ---
  if (millis() - lastInteractionTime > RESET_DELAY) {
    resetCurtains(); // Reset automatique après 5 minutes d'inactivité
  }
}

// ========== SOURCILS ==========
function drawEyebrows() {
  fill('black');
  beginShape();
  vertex(SGX, SY - 10 + offsetEyebrowD);
  bezierVertex(SGX - 150, SY - 90 + offsetEyebrowD, SGX - 150, SY + 50 + offsetEyebrowD, SGX - 210, SY + 5 + offsetEyebrowD);
  bezierVertex(SGX - 235, SY - 20 + offsetEyebrowD, SGX - 230, SY - 35 + offsetEyebrowD, SGX - 230, SY - 10 + offsetEyebrowD);
  bezierVertex(SGX - 230, SY + 50 + offsetEyebrowD, SGX - 220, SY + 80 + offsetEyebrowD, SGX - 0, SY + 10 + offsetEyebrowD);
  endShape(CLOSE);

  beginShape();
  vertex(SDX, SY - 10 - offsetEyebrow);
  bezierVertex(SDX + 150, SY - 90 - offsetEyebrow, SDX + 150, SY + 50 - offsetEyebrow, SDX + 210, SY + 5 - offsetEyebrow);
  bezierVertex(SDX + 235, SY - 20 - offsetEyebrow, SDX + 230, SY - 30 - offsetEyebrow, SDX + 230, SY - 10 - offsetEyebrow);
  bezierVertex(SDX + 230, SY + 50 - offsetEyebrow, SDX + 220, SY + 80 - offsetEyebrow, SDX + 0, SY + 10 - offsetEyebrow);
  endShape(CLOSE);
}

// ========== LUNETTES & MOUSTACHE ==========
function drawGlassesAndMustache() {
  push();
  beginShape();
  stroke("#D9B85E");
  strokeWeight(10);
  noFill();
  vertex(pontDebut, eyeY - 20);
  bezierVertex(pontAX, eyeY - 50, pontBX, eyeY - 50, pontFin, eyeY - 20);
  endShape();

  noStroke();
  fill("#D9B85E");
  ellipse(leftEyeX, eyeY, contour);
  ellipse(rightEyeX, eyeY, contour);
  fill("#87DBEA");
  ellipse(leftEyeX, eyeY, verre);
  ellipse(rightEyeX, eyeY, verre);
  pop();

  push();
  let startX = width / 2;
  let startY = eyeY + 200;
  stroke("black");
  strokeWeight(4);
  fill('black');

  beginShape();
  vertex(startX, startY - 10);
  bezierVertex(startX - 150, startY - 90, startX - 150, startY + 50, startX - 210, startY + 5);
  bezierVertex(startX - 235, startY - 20, startX - 230, startY - 35, startX - 230, startY - 10);
  bezierVertex(startX - 230, startY + 50, startX - 220, startY + 80, startX - 0, startY + 10);
  endShape();

  beginShape();
  vertex(startX, startY - 10);
  bezierVertex(startX + 150, startY - 90, startX + 150, startY + 50, startX + 210, startY + 5);
  bezierVertex(startX + 235, startY - 20, startX + 230, startY - 35, startX + 230, startY - 10);
  bezierVertex(startX + 230, startY + 50, startX + 220, startY + 80, startX + 0, startY + 10);
  endShape();

  const reflet = {
    nParticles: 30,
    particleSize: 15,
    angleRotation: 4.5,
    radius: 85,
    color: '#ffffff'
  };

  // Points blancs des reflets sur chaque verre
  stroke('white');
  strokeWeight(reflet.particleSize);
  const angleStep = 0.5 * PI / reflet.nParticles;

  for (let i = 0; i < reflet.nParticles; i++) {
    const angle = angleStep * i + reflet.angleRotation;
    let x = cos(angle) * reflet.radius + width * 0.5;
    let y = sin(angle) * reflet.radius + eyeY;

    // Décalage horizontal pour positionner le reflet sur chaque verre
    point(x + (rightEyeX - width * 0.5), y);
    point(x + (leftEyeX - width * 0.5), y);
  }

  pop();
}

// ========== INTERACTIONS ==========
// Changer l'expression des sourcils quand on clique
function mouseClicked() {
  isFrowned = !isFrowned;
  resetInteractionTimer(); // Reset timer d'inactivité à chaque clic
}

// Gestion des touches
function keyPressed() {
  if (key === ' ') {
    // Si on est à l'écran de démarrage, commencer l'ouverture des rideaux
    if (showStartScreen && !openingCurtains) {
      openingCurtains = true;
      resetInteractionTimer(); // Reset timer d'inactivité
    }
  }
  else if (key === 'r' || key === 'R') {
    // Touche 'R' pour remettre les rideaux à zéro manuellement
    resetCurtains();
  }
}

// Fonction qui remet les rideaux à leur état initial
function resetCurtains() {
  showStartScreen = true;
  openingCurtains = false;
  curtainLeftX = 0;
  curtainRightX = width / 2;
  circles = []; // vider les bulles
  isFrowned = false;
  offsetEyebrow = 0;
  offsetEyebrowD = 0;
  resetInteractionTimer(); // Reset timer pour pas reset direct après
}

// Fonction pour réinitialiser le timer d'inactivité
function resetInteractionTimer() {
  lastInteractionTime = millis();
}

// On reset le timer à chaque mouvement souris pour ne pas déclencher le reset pendant qu'on interagit
function mouseMoved() {
  resetInteractionTimer();
}

// Optionnel : aussi reset quand on appuie sur une touche (utile si tu veux étendre plus tard)
// function keyTyped() {
//   resetInteractionTimer();
// }


/*
────────────────────────────────────────────
NOTE SUR LES SOURCES UTILISÉES
────────────────────────────────────────────

Le développement de cette expérience interactive a été réalisé en combinant :

• Les connaissances acquises durant les cours de l’UE INMI0001 (P5.js, generative design, interactivité),
• Et l’aide ponctuelle de l’intelligence artificielle ChatGPT (OpenAI) pour structurer certaines parties du code, trouver des solutions techniques, et optimiser l’implémentation.

Tous les éléments générés ont été adaptés et personnalisés en fonction de ma direction artistique et des exigences du projet.

Je suis capable d’expliquer et justifier le fonctionnement de chaque partie du code utilisé.
*/
