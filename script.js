const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
const navToggleLabel = document.getElementById("navToggleLabel");

navToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggleLabel.textContent = isOpen ? "Fechar menu" : "Abrir menu";
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggleLabel.textContent = "Abrir menu";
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
