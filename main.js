// =============================================
//  MSYSTEM — main.js
//  Animación de aparición al hacer scroll
// =============================================

// 1. Selecciona todos los elementos con clase "reveal"
const reveals = document.querySelectorAll('.reveal');

// 2. Crea el observador de intersección
//    Se dispara cuando un elemento entra al menos un 12% en pantalla
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {

    // 3. Si el elemento ya es visible en pantalla...
    if (entry.isIntersecting) {

      // 4. Espera un poco más por cada elemento (efecto escalonado)
      //    El primero aparece de inmediato, el segundo 80ms después, etc.
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);

      // 5. Deja de observar ese elemento (ya no necesita dispararse de nuevo)
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// 6. Empieza a observar cada elemento
reveals.forEach(el => observer.observe(el));
