const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

navToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    feedback.textContent = "Preencha os campos obrigatórios antes de enviar.";
    feedback.dataset.state = "error";
    form.reportValidity();
    return;
  }

  feedback.textContent = "Recebemos seu pedido de demonstração. Entraremos em contato em breve.";
  feedback.dataset.state = "success";
  form.reset();
});
