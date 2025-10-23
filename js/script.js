/* ========================================
   PORTAFOLIO PROFESIONAL - HEYDI VANESSA RIVERO
   JavaScript para funcionalidades interactivas
   ======================================== */

// ========================================
// CONFIGURACIÓN INICIAL Y VARIABLES GLOBALES
// ========================================

// Variables globales para elementos del DOM
let hamburger, navMenu, navLinks, contactForm, profileImage;

// Configuración de animaciones
const ANIMATION_CONFIG = {
    smileInterval: 30000, // 30 segundos
    blinkInterval: 2000,  // 2 segundos
    scrollOffset: 80      // Offset para scroll suave
};

// ========================================
// INICIALIZACIÓN CUANDO EL DOM ESTÉ LISTO
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portafolio de Heydi Vanessa Rivero cargado correctamente');
    
    // Inicializar todos los componentes
    initializeNavigation();
    initializeContactForm();
    initializeAnimations();
    initializeScrollEffects();
    initializeImageAnimations();
    
    console.log('✅ Todas las funcionalidades inicializadas');
});

// ========================================
// NAVEGACIÓN RESPONSIVE Y MENÚ HAMBURGUESA
// ========================================
function initializeNavigation() {
    // Obtener elementos del DOM
    hamburger = document.querySelector('.hamburger');
    navMenu = document.querySelector('.nav-menu');
    navLinks = document.querySelectorAll('.nav-link');
    
    // Event listener para el menú hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Event listeners para los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Event listener para cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            closeMobileMenu();
        }
    });
    
    console.log('📱 Navegación inicializada');
}

// Función para alternar el menú móvil
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevenir scroll del body cuando el menú está abierto
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Función para cerrar el menú móvil
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Función para manejar clics en enlaces de navegación
function handleNavClick(event) {
    event.preventDefault();
    
    const targetId = event.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        // Cerrar menú móvil si está abierto
        closeMobileMenu();
        
        // Scroll suave hacia la sección
        const offsetTop = targetSection.offsetTop - ANIMATION_CONFIG.scrollOffset;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        console.log(`🎯 Navegando a: ${targetId}`);
    }
}

// ========================================
// FORMULARIO DE CONTACTO
// ========================================
function initializeContactForm() {
    contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        
        // Validación en tiempo real
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
        
        console.log('📝 Formulario de contacto inicializado');
    }
}

// Función para manejar el envío del formulario
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Obtener datos del formulario
    const formData = new FormData(contactForm);
    const nombre = formData.get('nombre');
    const email = formData.get('email');
    const mensaje = formData.get('mensaje');
    
    // Validar todos los campos
    if (validateForm(nombre, email, mensaje)) {
        // Simular envío del formulario
        simulateFormSubmission(nombre, email, mensaje);
    }
}

// Función para validar el formulario completo
function validateForm(nombre, email, mensaje) {
    let isValid = true;
    
    // Validar nombre
    if (!nombre || nombre.trim().length < 2) {
        showFieldError('nombre', 'El nombre debe tener al menos 2 caracteres');
        isValid = false;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showFieldError('email', 'Por favor ingresa un email válido');
        isValid = false;
    }
    
    // Validar mensaje
    if (!mensaje || mensaje.trim().length < 10) {
        showFieldError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    }
    
    return isValid;
}

// Función para validar un campo individual
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    switch (field.name) {
        case 'nombre':
            if (value.length < 2) {
                showFieldError('nombre', 'El nombre debe tener al menos 2 caracteres');
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError('email', 'Por favor ingresa un email válido');
            }
            break;
        case 'mensaje':
            if (value.length < 10) {
                showFieldError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
            }
            break;
    }
}

// Función para mostrar error en un campo
function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    
    // Remover error anterior si existe
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Crear elemento de error
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#ff6b6b';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '0.5rem';
    
    // Agregar error al campo
    formGroup.appendChild(errorElement);
    field.style.borderColor = '#ff6b6b';
}

// Función para limpiar error de un campo
function clearFieldError(event) {
    const field = event.target;
    const formGroup = field.closest('.form-group');
    const existingError = formGroup.querySelector('.field-error');
    
    if (existingError) {
        existingError.remove();
        field.style.borderColor = 'rgba(123, 200, 50, 0.3)';
    }
}

// Función para simular el envío del formulario
function simulateFormSubmission(nombre, email, mensaje) {
    // Mostrar estado de carga
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;
    
    // Simular delay de envío
    setTimeout(() => {
        // Mostrar mensaje de éxito
        showSuccessMessage();
        
        // Limpiar formulario
        contactForm.reset();
        
        // Restaurar botón
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Log en consola como se especifica
        console.log('Formulario enviado correctamente');
        console.log('📧 Datos del formulario:', {
            nombre: nombre,
            email: email,
            mensaje: mensaje,
            timestamp: new Date().toISOString()
        });
        
    }, 2000);
}

// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    // Crear elemento de mensaje de éxito
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            background: #7BC832;
            color: #084003;
            padding: 1rem 2rem;
            border-radius: 10px;
            margin-top: 1rem;
            text-align: center;
            font-weight: 600;
            animation: fadeInUp 0.5s ease-out;
        ">
            ✅ ¡Mensaje enviado correctamente! Te contactaremos pronto.
        </div>
    `;
    
    // Insertar mensaje después del formulario
    contactForm.parentNode.insertBefore(successMessage, contactForm.nextSibling);
    
    // Remover mensaje después de 5 segundos
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// ========================================
// EFECTOS DE SCROLL Y ANIMACIONES
// ========================================
function initializeScrollEffects() {
    // Efecto de navbar al hacer scroll
    window.addEventListener('scroll', handleScroll);
    
    // Animaciones al hacer scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll('.experience-card, .project-card, .skill-item');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    console.log('📜 Efectos de scroll inicializados');
}

// Función para manejar el scroll
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(8, 64, 3, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(8, 64, 3, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

// Función para manejar intersecciones (animaciones al scroll)
function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}

// ========================================
// ANIMACIONES DE LA IMAGEN DE PERFIL
// ========================================
function initializeImageAnimations() {
    profileImage = document.getElementById('profileImage');
    
    if (profileImage) {
        // Iniciar animaciones automáticas
        startImageAnimations();
        
        // Agregar efectos de hover
        addImageHoverEffects();
        
        console.log('🖼️ Animaciones de imagen inicializadas');
    }
}

// Función para iniciar las animaciones automáticas de la imagen
function startImageAnimations() {
    // Animación de sonrisa cada 30 segundos
    setInterval(() => {
        triggerSmileAnimation();
    }, ANIMATION_CONFIG.smileInterval);
    
    // Animación de parpadeo cada 2 segundos
    setInterval(() => {
        triggerBlinkAnimation();
    }, ANIMATION_CONFIG.blinkInterval);
}

// Función para activar animación de sonrisa
function triggerSmileAnimation() {
    const smileElement = document.querySelector('.smile-animation');
    if (smileElement) {
        smileElement.style.animation = 'none';
        smileElement.offsetHeight; // Trigger reflow
        smileElement.style.animation = 'smile 3s infinite';
        
        console.log('😊 Animación de sonrisa activada');
    }
}

// Función para activar animación de parpadeo
function triggerBlinkAnimation() {
    const blinkElement = document.querySelector('.blink-animation');
    if (blinkElement) {
        blinkElement.style.animation = 'none';
        blinkElement.offsetHeight; // Trigger reflow
        blinkElement.style.animation = 'blink 2s infinite';
        
        console.log('👁️ Animación de parpadeo activada');
    }
}

// Función para agregar efectos de hover a la imagen
function addImageHoverEffects() {
    const imageContainer = document.querySelector('.profile-image-container');
    
    if (imageContainer) {
        imageContainer.addEventListener('mouseenter', () => {
            // Efecto de brillo al hacer hover
            profileImage.style.filter = 'brightness(1.1) saturate(1.2)';
            
            // Activar animaciones manualmente
            triggerSmileAnimation();
            triggerBlinkAnimation();
        });
        
        imageContainer.addEventListener('mouseleave', () => {
            // Restaurar imagen normal
            profileImage.style.filter = 'brightness(1) saturate(1)';
        });
    }
}

// ========================================
// FUNCIONES UTILITARIAS
// ========================================

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos de la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#7BC832' : type === 'error' ? '#ff6b6b' : '#A5EA5C'};
        color: ${type === 'success' ? '#084003' : '#FFFFFF'};
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Remover notificación después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Función para detectar dispositivos móviles
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// Función para optimizar animaciones en dispositivos móviles
function optimizeForMobile() {
    if (isMobileDevice()) {
        // Reducir intervalos de animación en móviles para ahorrar batería
        ANIMATION_CONFIG.smileInterval = 60000; // 1 minuto
        ANIMATION_CONFIG.blinkInterval = 4000;  // 4 segundos
        
        console.log('📱 Optimizaciones móviles aplicadas');
    }
}

// ========================================
// MANEJO DE ERRORES Y LOGGING
// ========================================

// Función para manejar errores de JavaScript
window.addEventListener('error', function(event) {
    console.error('❌ Error en el portafolio:', event.error);
    showNotification('Ha ocurrido un error. Por favor, recarga la página.', 'error');
});

// Función para logging de rendimiento
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`⚡ Página cargada en ${loadTime.toFixed(2)}ms`);
    
    // Optimizar para móviles si es necesario
    optimizeForMobile();
});

// ========================================
// FUNCIONES DE ACCESIBILIDAD
// ========================================

// Función para mejorar la accesibilidad del teclado
document.addEventListener('keydown', function(event) {
    // Cerrar menú móvil con tecla Escape
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
    
    // Navegación con teclado en el formulario
    if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
        const form = event.target.closest('form');
        if (form) {
            const inputs = Array.from(form.querySelectorAll('input, textarea'));
            const currentIndex = inputs.indexOf(event.target);
            const nextInput = inputs[currentIndex + 1];
            
            if (nextInput) {
                nextInput.focus();
            } else {
                form.querySelector('button[type="submit"]').focus();
            }
        }
    }
});

// ========================================
// INICIALIZACIÓN FINAL
// ========================================

// Mensaje de bienvenida en consola
console.log(`
🎉 ¡Bienvenido al portafolio de Heydi Vanessa Rivero!
👩‍💼 Administradora de Empresas | Visitadora Médica | Emprendedora
🌿 Especialista en Productos Naturales
📧 Contacto: heydi.rivero@email.com
📱 Instagram: @soyvanessarivero

Desarrollado con ❤️ por Welinton Suares
`);

// Exportar funciones para uso global si es necesario
window.PortfolioApp = {
    showNotification,
    triggerSmileAnimation,
    triggerBlinkAnimation,
    isMobileDevice
};

// ========================================
// FUNCIONES DEL CATÁLOGO VITALIAH
// ========================================

// Datos del catálogo de colágenos Vitaliah
const vitaliahProducts = {
    vitaliah1: {
        title: 'Colágeno Hidrolizado',
        description: 'Colágeno hidrolizado de alta calidad para mejorar la elasticidad de la piel y fortalecer las articulaciones.',
        image: 'https://res.cloudinary.com/dkrx51gvm/image/upload/v1761181378/WhatsApp_Image_2025-10-22_at_8.02.35_PM_aqedcz.jpg',
        features: ['100% Natural', 'Sin Conservantes', 'Hidrolizado', 'Fácil Absorción']
    },
    vitaliah2: {
        title: 'Colágeno con Vitamina C',
        description: 'Combinación perfecta de colágeno hidrolizado con vitamina C para potenciar la producción natural de colágeno.',
        image: 'https://res.cloudinary.com/dkrx51gvm/image/upload/v1761181378/WhatsApp_Image_2025-10-22_at_8.02.35_PM_aqedcz.jpg',
        features: ['Con Vitamina C', 'Antioxidante', 'Refuerza Defensas', 'Mejora Absorción']
    },
    vitaliah3: {
        title: 'Colágeno Marino',
        description: 'Colágeno extraído del pescado marino, rico en aminoácidos esenciales para la regeneración celular.',
        image: 'https://res.cloudinary.com/dkrx51gvm/image/upload/v1761181378/WhatsApp_Image_2025-10-22_at_8.02.35_PM_aqedcz.jpg',
        features: ['Origen Marino', 'Alta Pureza', 'Aminoácidos', 'Regeneración']
    },
    vitaliah4: {
        title: 'Colágeno Premium',
        description: 'Nuestra fórmula más avanzada con colágeno hidrolizado, ácido hialurónico y vitaminas del complejo B.',
        image: 'https://res.cloudinary.com/dkrx51gvm/image/upload/v1761181378/WhatsApp_Image_2025-10-22_at_8.02.35_PM_aqedcz.jpg',
        features: ['Fórmula Premium', 'Ácido Hialurónico', 'Complejo B', 'Máxima Eficacia']
    }
};

// Función para abrir el modal del catálogo
function openCatalogModal(productId) {
    const modal = document.getElementById('catalogModal');
    const product = vitaliahProducts[productId];
    
    if (product && modal) {
        // Actualizar contenido del modal
        document.getElementById('modalImage').src = product.image;
        document.getElementById('modalImage').alt = product.title;
        document.getElementById('modalTitle').textContent = product.title;
        document.getElementById('modalDescription').textContent = product.description;
        
        // Actualizar características
        const featuresContainer = document.querySelector('.modal-features');
        featuresContainer.innerHTML = '';
        
        product.features.forEach(feature => {
            const featureTag = document.createElement('span');
            featureTag.className = 'feature-tag';
            featureTag.textContent = feature;
            featuresContainer.appendChild(featureTag);
        });
        
        // Mostrar modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        console.log(`🛍️ Abriendo catálogo: ${product.title}`);
        
        // Agregar efecto de entrada
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }
}

// Función para cerrar el modal del catálogo
function closeCatalogModal() {
    const modal = document.getElementById('catalogModal');
    
    if (modal) {
        // Efecto de salida
        modal.querySelector('.modal-content').style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 200);
        
        console.log('❌ Cerrando catálogo');
    }
}

// Función para solicitar información del producto
function contactForProduct() {
    const productTitle = document.getElementById('modalTitle').textContent;
    
    // Llenar automáticamente el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const messageField = document.getElementById('mensaje');
        if (messageField) {
            messageField.value = `Hola Heydi, me interesa obtener más información sobre el producto: ${productTitle}. Por favor contáctame para conocer precios y disponibilidad.`;
        }
        
        // Scroll hacia el formulario
        const contactSection = document.getElementById('contacto');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Cerrar modal
        closeCatalogModal();
        
        // Mostrar notificación
        showNotification(`Formulario preparado para: ${productTitle}`, 'success');
        
        console.log(`📧 Preparando contacto para: ${productTitle}`);
    }
}

// Función para cerrar modal con tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('catalogModal');
        if (modal && modal.style.display === 'block') {
            closeCatalogModal();
        }
    }
});

// Función para cerrar modal al hacer clic fuera del contenido
document.addEventListener('click', function(event) {
    const modal = document.getElementById('catalogModal');
    if (modal && event.target === modal) {
        closeCatalogModal();
    }
});

// Actualizar las funciones exportadas
window.PortfolioApp = {
    showNotification,
    triggerSmileAnimation,
    triggerBlinkAnimation,
    isMobileDevice,
    openCatalogModal,
    closeCatalogModal,
    contactForProduct
};
