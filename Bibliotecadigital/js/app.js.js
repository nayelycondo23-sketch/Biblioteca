/*=========================================================
    BIBLIOTECA DIGITAL
    Archivo: app.js
=========================================================*/

/*=========================================================
    ESPERAR A QUE EL DOCUMENTO CARGUE
=========================================================*/
document.addEventListener("DOMContentLoaded", () => {

    /*=====================================================
        VARIABLES
    =====================================================*/
    const formulario = document.getElementById("formularioContacto");
    const btnArriba = document.getElementById("btnArriba");
    const navbar = document.getElementById("navbar");

    /*=====================================================
        ANIMACIÓN AL HACER SCROLL
    =====================================================*/

    // Selecciona todas las secciones principales
    const elementos = document.querySelectorAll("section");

    // Agrega la clase inicial para ocultarlas
    elementos.forEach(elemento => {
        elemento.classList.add("animacion");
    });

    // Función que muestra las secciones cuando aparecen
    function mostrarElementos() {

        elementos.forEach(elemento => {

            const posicion = elemento.getBoundingClientRect().top;
            const pantalla = window.innerHeight * 0.85;

            if (posicion < pantalla) {
                elemento.classList.add("visible");
            }

        });

    }

    mostrarElementos();

    /*=====================================================
        EVENTO SCROLL
    =====================================================*/

    window.addEventListener("scroll", () => {

        // Ejecuta animaciones
        mostrarElementos();

        /*=============================================
            BOTÓN VOLVER ARRIBA
        =============================================*/

        if (window.scrollY > 300) {

            btnArriba.style.display = "block";

        } else {

            btnArriba.style.display = "none";

        }

        /*=============================================
            CAMBIO DE NAVBAR
        =============================================*/

        if (window.scrollY > 40) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });

    /*=====================================================
        BOTÓN VOLVER ARRIBA
    =====================================================*/

    btnArriba.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

    /*=====================================================
        VALIDACIÓN DEL FORMULARIO
    =====================================================*/

    formulario.addEventListener("submit", function (e) {

        // Evita el envío automático
        e.preventDefault();

        // Obtener valores
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const asunto = document.getElementById("asunto").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        // Expresión regular para validar correo
        const expresionCorreo =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        /*=========================================
            VALIDACIONES
        =========================================*/

        if (nombre === "") {

            alert("Ingrese su nombre.");

            return;

        }

        if (correo === "") {

            alert("Ingrese su correo electrónico.");

            return;

        }

        if (!expresionCorreo.test(correo)) {

            alert("Ingrese un correo válido.");

            return;

        }

        if (asunto === "") {

            alert("Ingrese un asunto.");

            return;

        }

        if (mensaje === "") {

            alert("Escriba un mensaje.");

            return;

        }

        if (mensaje.length < 10) {

            alert("El mensaje debe contener al menos 10 caracteres.");

            return;

        }

        /*=========================================
            CONFIRMACIÓN
        =========================================*/

        alert("¡Mensaje enviado correctamente! Nos pondremos en contacto con usted.");

        // Limpia el formulario
        formulario.reset();

    });

    /*=====================================================
        SCROLL SUAVE EN EL MENÚ
    =====================================================*/

    const enlaces = document.querySelectorAll(".nav-link");

    enlaces.forEach(enlace => {

        enlace.addEventListener("click", function (e) {

            e.preventDefault();

            const destino = document.querySelector(this.getAttribute("href"));

            if (destino) {

                destino.scrollIntoView({

                    behavior: "smooth"

                });

            }

            // Cierra el menú en dispositivos móviles
            const menu = document.querySelector(".navbar-collapse");

            if (menu.classList.contains("show")) {

                const bsCollapse = bootstrap.Collapse.getInstance(menu);

                if (bsCollapse) {

                    bsCollapse.hide();

                }

            }

        });

    });

});