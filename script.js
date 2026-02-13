/*
 * script.js
 *
 * Este archivo contiene la lógica para gestionar los eventos de los botones en la
 * página de San Valentín. Al presionar el botón "Sí", se mostrará un mensaje
 * de celebración y una galería de imágenes (que puedes personalizar añadiendo
 * tus propias fotos a la carpeta images/ y listándolas en el arreglo de
 * celebrationImages). Al presionar el botón "No", se mostrará un mensaje de
 * enfado acompañado de imágenes de enojo.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const yesBtn = document.getElementById('yesButton');
    const noBtn = document.getElementById('noButton');
    const messageContainer = document.getElementById('messageContainer');
    const mainContainer = document.querySelector('.container');
    const messageText = document.getElementById('messageText');
    const imagesContainer = document.getElementById('imagesContainer');
    const backButton = document.getElementById('backButton');

    // Referencia al contenedor de botones para calcular posiciones relativas
    const buttonsContainer = document.querySelector('.buttons');

    /**
     * Posiciona inicialmente el botón "No" dentro del contenedor de botones de
     * manera que aparezca a la derecha del botón "Sí" con un pequeño espacio.
     */
    (function setInitialNoButtonPosition() {
        // Coordenadas relativas al contenedor
        const containerRect = buttonsContainer.getBoundingClientRect();
        const yesRect = yesBtn.getBoundingClientRect();
        // Distancia entre el final del botón "Sí" y el comienzo del botón "No"
        const gap = 20; // igual que el gap definido en CSS para .buttons
        const offsetTop = yesRect.top - containerRect.top;
        const offsetLeft = (yesRect.left - containerRect.left) + yesBtn.offsetWidth + gap;
        noBtn.style.top = `${offsetTop}px`;
        noBtn.style.left = `${offsetLeft}px`;
    })();

    /**
     * Mueve el botón "No" aleatoriamente dentro del contenedor de botones cuando
     * el usuario pasa el ratón por encima. Calcula un nuevo valor para `top`
     * y `left` basado en el tamaño del contenedor y del botón para asegurarse
     * de que siempre permanezca visible.
     */
    function moveNoButtonRandomly() {
        const containerWidth = buttonsContainer.clientWidth;
        const containerHeight = buttonsContainer.clientHeight;
        const maxX = containerWidth - noBtn.offsetWidth;
        const maxY = containerHeight - noBtn.offsetHeight;

        // Obtener posición actual
        const currentX = parseFloat(noBtn.style.left) || 0;
        const currentY = parseFloat(noBtn.style.top) || 0;

        // Definir distancia de salto más larga
        const jumpDistance = 500; // píxeles, puedes ajustar este valor

        // Elegir dirección aleatoria
        const angle = Math.random() * 10 * Math.PI;
        let newX = currentX + Math.cos(angle) * jumpDistance;
        let newY = currentY + Math.sin(angle) * jumpDistance;

        // Limitar para que no salga del contenedor
        newX = Math.max(0, Math.min(maxX, newX));
        newY = Math.max(0, Math.min(maxY, newY));

        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;
    }

        // Hacer que el botón "No" escape más rápido usando un intervalo mientras el mouse está encima
        let escapeInterval = null;
        noBtn.addEventListener('mouseenter', () => {
            if (!escapeInterval) {
                escapeInterval = setInterval(moveNoButtonRandomly, 60); // Se mueve cada 60ms
            }
        });
        noBtn.addEventListener('mouseleave', () => {
            if (escapeInterval) {
                clearInterval(escapeInterval);
                escapeInterval = null;
            }
        });

    /**
     * Muestra un mensaje y un conjunto de imágenes en el contenedor de mensaje.
     * @param {string} text - El texto a mostrar.
     * @param {Array<string>} imagePaths - Array de rutas de imágenes a cargar.
     */
    function displayMessage(text, imagePaths) {
        // Ocultar el contenedor principal y mostrar el de mensaje
        mainContainer.style.display = 'none';
        messageContainer.classList.remove('hidden');
        messageText.textContent = text;

        // Vaciar contenedor de imágenes previo
        imagesContainer.innerHTML = '';

        // Crear una imagen para cada ruta en imagePaths
        imagePaths.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = '';
            imagesContainer.appendChild(img);
        });
    }

    // Imagenes de celebración (reemplaza o añade tus propias fotos aquí)
    const celebrationImages = [
        // 'images/celebration.png'
        'images/feliz.gif'
        // Puedes añadir más archivos como 'images/foto2.jpg', etc.
    ];

    // Imagenes de enojo
    const angryImages = [
        // 'images/angry.png',
        'images/lotso.jpg'
    ];

    // Evento de clic en el botón Sí
    /**
     * Carga y lanza confeti con forma de corazones cuando se acepta la propuesta.
     * Utilizamos la función `confetti.shapeFromText` proporcionada por la
     * biblioteca canvas‑confetti para crear una forma personalizada a partir de un
     * emoji de corazón【284155622320499†L183-L218】. Luego llamamos a la función
     * `confetti()` con opciones que producen partículas en forma de corazón y
     * colores rosados, como sugiere el ejemplo de configuración para corazones
     * del repositorio tsParticles【715081888602293†L365-L383】.
     */
    function launchHeartConfetti() {
        // Crear una forma de corazón basada en un emoji utilizando la API
        // shapeFromText. El valor de scalar ajusta el tamaño del emoji rasterizado.
        const heart = confetti.shapeFromText({ text: '❤️', scalar: 1.2 });
        // Definir colores inspirados en la paleta de corazones del ejemplo de
        // tsParticles: tonos de rosa y fucsia【715081888602293†L365-L383】.
        const colors = ['#FFC0CB', '#FF69B4', '#FF1493', '#C71585'];
        // Disparar varias ráfagas de corazones con distintos tamaños para un
        // efecto más rico. Cada llamada se ejecuta con un pequeño retraso.
        confetti({
            shapes: [heart],
            particleCount: 50,
            spread: 80,
            startVelocity: 45,
            origin: { y: 0.6 },
            colors: colors,
            scalar: 1
        });
        // Llamadas adicionales para variar el tamaño de las partículas
        confetti({
            shapes: [heart],
            particleCount: 30,
            spread: 100,
            startVelocity: 35,
            origin: { y: 0.6 },
            colors: colors,
            scalar: 1.5
        });
    }

    // Evento de clic en el botón Sí
    yesBtn.addEventListener('click', () => {
        // Lanzar el confeti de corazones antes de mostrar el mensaje
        launchHeartConfetti();
        displayMessage('¡Gracias por ser mi San Valentín! Amorcito te debo 10000 besos ❤️', celebrationImages);
    });

    // Evento de clic en el botón No
    noBtn.addEventListener('click', () => {
        displayMessage('Por que no???? ahora ya no ntt 😠', angryImages);
    });

    // Evento de clic para volver a la pantalla principal
    backButton.addEventListener('click', () => {
        messageContainer.classList.add('hidden');
        mainContainer.style.display = 'block';
    });
});