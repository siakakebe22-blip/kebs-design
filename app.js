const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nom = document.getElementById("nom").value.trim();
    const projet = document.getElementById("projet").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!nom || !projet || !message) { alert("Merci de remplir tous les champs."); return; }
    const texte = "Bonjour KEB'S Design !\n\nNom : " + nom + "\nMon projet : " + projet + "\nDescription : " + message + "\n\nJe souhaite obtenir des informations sur vos services.";
    window.open("https://wa.me/224624460422?text=" + encodeURIComponent(texte), "_blank", "noopener,noreferrer");
  });
}
document.documentElement.classList.add("js-enabled");
const revealItems = document.querySelectorAll(".services .grid article, .about > *, .contact > *");
revealItems.forEach(item => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else { revealItems.forEach(item => item.classList.add("is-visible")); }
