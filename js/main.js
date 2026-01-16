// ==========================================
// JavaScript Principal - El Reino Delicias
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // Cargar Secciones Dinámicamente
    // ==========================================
    const sections = [
        { id: 'nosotros', file: 'sections/nosotros.html', container: 'nosotros' },
        { id: 'servicios', file: 'sections/servicios.html', container: 'servicios' },
        { id: 'ministerios', file: 'sections/ministerios.html', container: 'ministerios' },
        { id: 'eventos', file: 'sections/eventos.html', container: 'eventos' },
        { id: 'contacto', file: 'sections/contacto.html', container: 'contacto' }
    ];

    let sectionsLoaded = 0;
    const totalSections = sections.length;

    sections.forEach(section => {
        fetch(section.file)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(html => {
                const container = document.getElementById(section.container);
                if (container) {
                    container.innerHTML = html;
                    sectionsLoaded++;
                    console.log(`Sección ${section.id} cargada (${sectionsLoaded}/${totalSections})`);
                    
                    // Cuando todas las secciones estén cargadas, habilitar navegación
                    if (sectionsLoaded === totalSections) {
                        console.log('Todas las secciones cargadas');
                        initializeNavigation();
                    }
                } else {
                    console.error(`Contenedor no encontrado: ${section.container}`);
                }
            })
            .catch(error => {
                console.error(`Error cargando ${section.file}:`, error);
                sectionsLoaded++;
            });
    });
    // Función para inicializar la navegación suave
    function initializeNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const headerOffset = 80;
                        const elementPosition = targetElement.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                        
                        console.log(`Navegando a: ${targetId}`);
                    } else {
                        console.error(`Elemento no encontrado: ${targetId}`);
                    }
                }
            });
        });
    }

    // Banner siempre visible: sin control de cierre en JS
    
    // ==========================================
    // Navegación Móvil (Hamburger Menu)
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Recargar página al hacer clic en el logo
    const logoLink = document.querySelector('.logo-link');
    if (logoLink) {
        logoLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = window.location.origin + window.location.pathname;
        });
    }

    // Recargar página al hacer clic en "Inicio"
    const inicioLink = document.querySelector('.nav-link[href="#inicio"]');
    if (inicioLink) {
        inicioLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (hamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
            window.location.href = window.location.origin + window.location.pathname;
        });
    }

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace (excepto Inicio que ya se maneja arriba)
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href !== '#inicio') {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            }
        });
    }

    // ==========================================
    // Navegación Suave y Activa
    // ==========================================
    const sectionElements = document.querySelectorAll('section[id]');
    
    function activateNavLink() {
        let current = '';
        const scrollY = window.pageYOffset;

        sectionElements.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = sectionId;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', activateNavLink);

    // ==========================================
    // Header con efecto al hacer scroll
    // ==========================================
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 51, 102, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 51, 102, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // ==========================================
    // Animación del botón Scroll Down
    // ==========================================
    const scrollDownBtn = document.querySelector('.scroll-down');
    
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', function() {
            const nosotrosSection = document.getElementById('nosotros');
            if (nosotrosSection) {
                nosotrosSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ==========================================
    // Formulario de Contacto
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores del formulario
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // Validación básica
            if (!name || !email || !message) {
                showNotification('Por favor, completa todos los campos obligatorios.', 'error');
                return;
            }

            // Validar email
            if (!isValidEmail(email)) {
                showNotification('Por favor, ingresa un email válido.', 'error');
                return;
            }

            // Aquí puedes agregar la lógica para enviar el formulario
            // Por ejemplo, usando fetch() para enviar a un servidor
            
            // Simulación de envío exitoso
            showNotification('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.', 'success');
            contactForm.reset();
        });
    }

    // ==========================================
    // Función para validar email
    // ==========================================
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // ==========================================
    // Sistema de Notificaciones
    // ==========================================
    function showNotification(message, type = 'info') {
        // Eliminar notificación previa si existe
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Crear nueva notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Estilos en línea para la notificación
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 5px 20px rgba(0, 0, 0, 0.2)',
            zIndex: '10000',
            maxWidth: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            animation: 'slideInRight 0.3s ease',
            backgroundColor: type === 'success' ? '#87CEEB' : '#ff6b6b',
            color: type === 'success' ? '#003366' : '#fff',
            fontWeight: '500'
        });

        document.body.appendChild(notification);

        // Cerrar notificación
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.color = 'inherit';
        closeBtn.style.fontSize = '1.5rem';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.padding = '0';
        closeBtn.style.lineHeight = '1';

        closeBtn.addEventListener('click', function() {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto-cerrar después de 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // ==========================================
    // Animaciones al hacer scroll (Intersection Observer)
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animaciones a elementos específicos
    const animatedElements = document.querySelectorAll('.service-card, .ministry-card, .event-card, .about-text, .about-image');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // ==========================================
    // Agregar animaciones CSS dinámicamente
    // ==========================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }

        /* Efectos hover adicionales */
        .service-card, .ministry-card, .event-card {
            will-change: transform;
        }

        /* Smooth scroll para navegadores antiguos */
        html {
            scroll-behavior: smooth;
        }
    `;
    document.head.appendChild(style);

    // ==========================================
    // Año actual en el footer
    // ==========================================
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.innerHTML = `&copy; ${currentYear} El Reino Delicias. Todos los derechos reservados.`;
    }

    // ==========================================
    // Efecto parallax suave en hero
    // ==========================================
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    console.log('El Reino Delicias - Sitio Web Cargado Correctamente ✓');
});
