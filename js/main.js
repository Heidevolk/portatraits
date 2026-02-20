// Esperamos a que el DOM cargue completamente
document.addEventListener("DOMContentLoaded", function() {

    /* ========================================
    ANIMACIÓN DE APARICIÓN AL HACER SCROLL
    ========================================
    Usamos 'IntersectionObserver' que es la forma moderna y eficiente
    de detectar cuando un elemento entra en la pantalla.
    */

    const observerOptions = {
        root: null,   // Usa el viewport del navegador como referencia
        threshold: 0.15, // El elemento debe estar un 15% visible para activarse
        rootMargin: "0px" 
    };

    // Definimos qué pasa cuando se detecta una intersección
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            // Si el elemento está entrando en pantalla...
            if (entry.isIntersecting) {
                // ...le añadimos la clase 'show' que activa la transición CSS
                entry.target.classList.add('show');
                // Opcional: Dejamos de observarlo para que solo se anime una vez
                observer.unobserve(entry.target); 
            }
        });
    };

    // Creamos el observador
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Seleccionamos todos los elementos que tengan la clase 'hidden'
    // (Las secciones, el footer, el hero)
    const hiddenElements = document.querySelectorAll('.hidden');
    
    // Le decimos al observador que vigile cada uno de esos elementos
    hiddenElements.forEach(el => observer.observe(el));

    /* ========================================
    EXTRA: EFECTO DE LUZ EN EL MOUSE (Opcional pero chimba)
    ========================================
    Esto rastrea el mouse sobre las tarjetas para el efecto de luz sutil.
    */
    document.getElementById("experiencia").onmousemove = e => {
        for(const tarjeta of document.getElementsByClassName("tarjeta-proyecto")) {
          const rect = tarjeta.getBoundingClientRect(),
                x = e.clientX - rect.left,
                y = e.clientY - rect.top;
      
          tarjeta.style.setProperty("--mouse-x", `${x}px`);
          tarjeta.style.setProperty("--mouse-y", `${y}px`);
        };
      }
});

/* ========================================
       FONDO ANIMADO DE ESTRELLAS (CANVAS)
       ======================================== */
    const canvas = document.getElementById('canvas-estrellas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let estrellas = [];

    // Ajustar el canvas al tamaño de la pantalla
    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Fábrica de estrellas
    class Estrella {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radio = Math.random() * 1.5; // Tamaños variados, chiquititas
            this.velocidadX = (Math.random() - 0.5) * 0.3; // Flote suave horizontal
            this.velocidadY = (Math.random() - 0.5) * 0.3; // Flote suave vertical
            this.opacidad = Math.random(); // Algunas brillan más que otras
        }

        actualizar() {
            this.x += this.velocidadX;
            this.y += this.velocidadY;

            // Si la estrella se sale de la pantalla, reaparece al otro lado
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }

        dibujar() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacidad})`; // Estrellitas blancas
            ctx.fill();
        }
    }

    // Llenar el cielo de estrellas
    function initEstrellas() {
        estrellas = [];
        // La cantidad depende del tamaño de tu pantalla (para no saturar)
        let cantidadEstrellas = Math.floor((width * height) / 8000); 
        for (let i = 0; i < cantidadEstrellas; i++) {
            estrellas.push(new Estrella());
        }
    }

    // Bucle de animación
    function animar() {
        // Limpiamos el frame anterior
        ctx.clearRect(0, 0, width, height);
        
        // Movemos y dibujamos cada estrella
        estrellas.forEach(estrella => {
            estrella.actualizar();
            estrella.dibujar();
        });

        // Llamamos al siguiente frame
        requestAnimationFrame(animar);
    }

    // Arrancamos motores
    initEstrellas();
    animar();