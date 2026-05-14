window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 60, 360)}ms`;
    observer.observe(item);
  });

  const bookingForm = document.querySelector("#bookingForm");
  const formMessage = document.querySelector("#formMessage");

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent =
      "Your booking has been sended. Confirmation and payment details will be shared by call and WhatsApp.";
    bookingForm.reset();
  });
});
