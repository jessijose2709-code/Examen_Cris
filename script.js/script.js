document.addEventListener("DOMContentLoaded", () => {
  const imagenes = document.querySelectorAll(".galeria img");

  imagenes.forEach(img => {
    img.addEventListener("click", () => {
      // Si ya está rotando, no hace nada hasta que termine
      if (img.classList.contains("rotar")) return;

      img.classList.add("rotar");

      // Quita la clase después de que termine la animación
      setTimeout(() => {
        img.classList.remove("rotar");
      }, 800); // debe coincidir con el tiempo de transición del CSS
    });
  });
});

