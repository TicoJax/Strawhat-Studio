document.getElementById("year").textContent = new Date().getFullYear();

const cards = document.querySelectorAll(".portfolio-card, .package-card");
cards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(245,184,75,0.16), rgba(255,255,255,0.075) 38%)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "";
  });
});
