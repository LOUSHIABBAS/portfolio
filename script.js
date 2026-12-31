// Notch menu (small screens): open, close, and close after choosing a link.
const toggle = document.getElementById("notch-toggle");
const links = document.getElementById("notch-links");

function setMenu(open) {
  links.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
}

toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
links.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});

// Demo video: plays only when asked, so nothing moves or downloads unprompted.
document.querySelectorAll("button[data-video]").forEach((button) => {
  const video = document.getElementById(button.dataset.video);
  button.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      button.textContent = "Pause demo";
      button.setAttribute("aria-pressed", "true");
    } else {
      video.pause();
      button.textContent = "Play demo";
      button.setAttribute("aria-pressed", "false");
    }
  });
});

// Contact form: send in place and say what happened. Without JavaScript the
// form still posts to Formspree the ordinary way.
const form = document.getElementById("contact-form");
const statusLine = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  statusLine.classList.remove("is-error");
  statusLine.textContent = "Sending your message.";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    statusLine.textContent = "Message sent. I'll reply by email.";
  } catch {
    statusLine.classList.add("is-error");
    statusLine.textContent = "The message didn't send. Try again, or email loushi.abbas@gmail.com.";
  } finally {
    button.disabled = false;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
