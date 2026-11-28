
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const projet = document.getElementById("projet").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!nom || !projet || !message) {
      alert("Merci de remplir tous les champs.");
      return;
    }

    const numeroWhatsApp = "224624460422";

    const texte =
      "Bonjour KEB'S Design !\n\n" +
      "Nom : " + nom + "\n" +
      "Mon projet : " + projet + "\n" +
      "Description : " + message + "\n\n" +
      "Je souhaite obtenir des informations sur vos services.";

    const lien = "https://wa.me/" + numeroWhatsApp +
      "?text=" + encodeURIComponent(texte);

    window.open(lien, "_blank", "noopener,noreferrer");
  });
}
