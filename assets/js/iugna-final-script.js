// JavaScript para la copia final exacta del Campus IUGNA

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades
    initLanguageSelector();
    initLoginForm();
    initCookieModal();
    initNotifications();
});

// Selector de idioma
function initLanguageSelector() {
    const toggle = document.getElementById('action-menu-toggle-0');
    const menu = document.getElementById('action-menu-0-menu');
    const languageLinks = document.querySelectorAll('.dropdown-item.menu-action');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isExpanded);
            
            if (isExpanded) {
                menu.classList.remove('show');
            } else {
                menu.classList.add('show');
            }
        });
        
        // Cerrar al hacer clic fuera
        document.addEventListener('click', function(e) {
            if (!toggle.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove('show');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Manejar selección de idioma
        languageLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remover clase active de todos los enlaces
                languageLinks.forEach(l => l.classList.remove('active'));
                
                // Agregar clase active al enlace seleccionado
                this.classList.add('active');
                
                // Actualizar el texto del toggle
                const selectedText = this.querySelector('.menu-action-text').textContent;
                const toggleText = toggle.childNodes[0];
                if (toggleText && toggleText.nodeType === Node.TEXT_NODE) {
                    toggleText.textContent = selectedText;
                }
                
                // Cerrar el menú
                menu.classList.remove('show');
                toggle.setAttribute('aria-expanded', 'false');
                
                // Mostrar notificación
                const lang = this.getAttribute('data-lang') || 'es';
                showNotification(`Idioma cambiado a: ${selectedText}`, 'info');
            });
        });
    }
}

// Formulario de login
function initLoginForm() {
    const form = document.getElementById('login');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const submitBtn = document.getElementById('loginbtn');
    
    if (form && submitBtn) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();
            
            // Validación básica
            if (!username || !password) {
                showNotification('Por favor, complete todos los campos.', 'error');
                return;
            }
            
            // Simular proceso de login
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Accediendo...';
            
            // Simular delay de autenticación
            setTimeout(() => {
                // Credenciales de demo (como se muestra en la página)
                if (username === '12345678' && password === '12345678') {
                    showNotification('¡Acceso exitoso! Redirigiendo al Campus IUGNA...', 'success');
                    
                    setTimeout(() => {
                        // Simular redirección al dashboard
                        window.location.hash = '#dashboard';
                        showNotification('Bienvenido al Campus Virtual del IUGNA', 'success');
                        resetLoginForm();
                    }, 2000);
                } else if (username === 'admin' && password === 'admin123') {
                    showNotification('¡Acceso de administrador exitoso!', 'success');
                    
                    setTimeout(() => {
                        showNotification('Acceso al panel de administración', 'info');
                        resetLoginForm();
                    }, 1500);
                } else {
                    showNotification('Credenciales incorrectas. Verifique su DNI.', 'error');
                    resetLoginForm();
                }
            }, 2500);
        });
    }
    
    function resetLoginForm() {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Acceder';
    }
}

// Modal de cookies
function initCookieModal() {
    const cookieBtn = document.getElementById('cookieNoticeBtn');
    const modal = document.getElementById('cookieModal');
    
    if (cookieBtn && modal) {
        cookieBtn.addEventListener('click', function() {
            showCookieModal();
        });
        
        // Cerrar modal con botón X
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                hideCookieModal();
            });
        }
        
        // Cerrar modal al hacer clic fuera
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideCookieModal();
            }
        });
    }
}

function showCookieModal() {
    const modal = document.getElementById('cookieModal');
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function hideCookieModal() {
    const modal = document.getElementById('cookieModal');
    if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function acceptCookies() {
    hideCookieModal();
    localStorage.setItem('iugna_cookies_accepted', 'true');
    showNotification('Configuración de cookies guardada correctamente', 'success');
}

// Sistema de notificaciones
function initNotifications() {
    // Crear contenedor de notificaciones si no existe
    if (!document.getElementById('notification-container')) {
        const container = document.createElement('div');
        container.id = 'notification-container';
        document.body.appendChild(container);
    }
}

function showNotification(message, type = 'info', duration = 4000) {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Iconos según el tipo
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    
    notification.innerHTML = `
        <i class="fa ${icons[type] || icons.info}"></i>
        <span class="notification-message">${message}</span>
        <button type="button" class="notification-close" onclick="closeNotification(this)">
            <i class="fa fa-times"></i>
        </button>
    `;
    
    // Agregar al contenedor
    container.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-cerrar después del tiempo especificado
    if (duration > 0) {
        setTimeout(() => {
            closeNotification(notification.querySelector('.notification-close'));
        }, duration);
    }
}

function closeNotification(button) {
    const notification = button.closest('.notification');
    if (notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }
}

// Funciones de accesibilidad
function initAccessibility() {
    // Navegación por teclado
    document.addEventListener('keydown', function(e) {
        // Escape para cerrar modales/menús
        if (e.key === 'Escape') {
            const activeMenu = document.querySelector('.dropdown-menu.show');
            if (activeMenu) {
                activeMenu.classList.remove('show');
                const toggle = document.getElementById('action-menu-toggle-0');
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'false');
                }
            }
            
            const modal = document.getElementById('cookieModal');
            if (modal && modal.classList.contains('show')) {
                hideCookieModal();
            }
        }
        
        // Enter en elementos clickeables
        if (e.key === 'Enter') {
            const target = e.target;
            if (target.classList.contains('dropdown-toggle')) {
                target.click();
            }
        }
    });
    
    // Mejorar contraste en focus
    const focusableElements = document.querySelectorAll('input, button, a, [tabindex]');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #007bff';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// Inicializar accesibilidad
document.addEventListener('DOMContentLoaded', initAccessibility);

// Utilidades adicionales
function validateDNI(dni) {
    // Validación básica de DNI argentino
    const dniRegex = /^\d{7,8}$/;
    return dniRegex.test(dni);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('es-AR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

// Manejo de errores globales
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
    showNotification('Ha ocurrido un error inesperado en el sistema.', 'error');
});

// Funciones para demo de ransomware (si es necesario)
window.iugnaDemo = {
    showLoginSuccess: function() {
        showNotification('¡Acceso exitoso al Campus Virtual IUGNA!', 'success');
    },
    
    showSystemAlert: function(message) {
        showNotification(message, 'warning', 0);
    },
    
    simulateSystemLock: function() {
        // Esta función podría ser usada para el demo de ransomware
        console.log('Demo: Sistema del Campus IUGNA bloqueado');
        showNotification('ATENCIÓN: Sistema comprometido - Demo de seguridad', 'error', 0);
    },
    
    showSecurityAlert: function() {
        showNotification('Alerta de seguridad: Acceso no autorizado detectado', 'warning', 0);
    }
};

// Mostrar mensaje de bienvenida al cargar
setTimeout(() => {
    showNotification('Campus Virtual IUGNA - Sistema de acceso cargado', 'info', 3000);
}, 1000);

