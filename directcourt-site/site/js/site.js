/* DEVELOPER: Victor Vanderstraeten, IS117-XXX, Fall, 2026 */
(function () {
  var form = document.getElementById("contactForm");
  if (!form) { return; }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      return;
    }
    document.getElementById("formAlert").classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
    document.getElementById("formAlert").scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
