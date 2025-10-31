// Fonction exécutée au chargement de la page
function initGallery() {
  console.log("Galerie initialisée");

  // Sélectionner toutes les images
  const images = document.querySelectorAll(".gallery img");

  // Ajouter un tabindex à chaque image pour navigation clavier
  images.forEach((img, index) => {
    img.setAttribute("tabindex", index + 1);

    // Gestion du focus clavier (TAB)
    img.addEventListener("focus", function () {
      upDate(this);
    });

    // Perte de focus
    img.addEventListener("blur", function () {
      unDo();
    });

    // Gestion de la touche Entrée
    img.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        upDate(this);
      }
    });
  });
}

// Fonction pour afficher l'image sélectionnée
function upDate(previewPic) {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.innerHTML = previewPic.alt;
}

// Fonction pour revenir à l'état initial
function unDo() {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "none";
  imageDiv.innerHTML = "Survolez ou sélectionnez une image pour l'afficher ici";
}
