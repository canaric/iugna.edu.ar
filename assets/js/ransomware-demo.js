// Script de demostración de ransomware para fines educativos
// SOLO PARA USO EN AMBIENTES CONTROLADOS Y CON AUTORIZACIÓN

// Función principal para iniciar la simulación
function iniciarSimulacionRansomware() {
    console.log('🚨 INICIANDO SIMULACIÓN DE RANSOMWARE - SOLO FINES EDUCATIVOS');
    
    // Simular proceso de login exitoso primero
    setTimeout(() => {
        mostrarPantallaInfeccion();
    }, 2000);
}

// Simular pantalla de "infección"
function mostrarPantallaInfeccion() {
    // Crear overlay de pantalla completa
    const overlay = document.createElement('div');
    overlay.id = 'ransomware-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, #000000, #1a0000);
        z-index: 999999;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: 'Courier New', monospace;
        color: #00ff00;
        animation: parpadeo 0.5s infinite alternate;
    `;
    
    // Agregar animación de parpadeo
    const style = document.createElement('style');
    style.textContent = `
        @keyframes parpadeo {
            0% { opacity: 0.8; }
            100% { opacity: 1; }
        }
        @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
        }
        .typing-text {
            overflow: hidden;
            white-space: nowrap;
            animation: typing 2s steps(40, end);
            border-right: 2px solid #00ff00;
        }
    `;
    document.head.appendChild(style);
    
    overlay.innerHTML = `
        <div style="text-align: center; max-width: 800px; padding: 20px;">
            <h1 style="color: #ff0000; font-size: 3em; margin-bottom: 20px; text-shadow: 2px 2px 4px #000;">
                ⚠️ SISTEMA COMPROMETIDO ⚠️
            </h1>
            
            <div id="infection-progress" style="margin: 30px 0;">
                <p class="typing-text" style="font-size: 1.2em;">Iniciando proceso de encriptación...</p>
            </div>
            
            <div id="file-list" style="background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; margin: 20px 0; text-align: left;">
                <!-- Los archivos se agregarán dinámicamente -->
            </div>
            
            <div style="margin-top: 30px;">
                <button onclick="continuarDemostracion()" 
                        style="background: #ff4444; color: white; padding: 15px 30px; 
                               font-size: 18px; border: none; border-radius: 5px; 
                               cursor: pointer; animation: parpadeo 1s infinite;">
                    CONTINUAR DEMOSTRACIÓN
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Simular encriptación de archivos
    simularEncriptacionArchivos();
}

// Simular proceso de encriptación
function simularEncriptacionArchivos() {
    const archivos = [
        '📁 /IUGNA/Expedientes/Cadetes_2024.pdf',
        '📁 /IUGNA/Personal/Nomina_completa.xlsx',
        '📁 /IUGNA/Academico/Calificaciones.db',
        '📁 /IUGNA/Administrativo/Presupuesto_2024.docx',
        '📁 /IUGNA/Operaciones/Planes_seguridad.pdf',
        '📁 /IUGNA/Recursos/Inventario_equipos.xlsx',
        '📁 /IUGNA/Legal/Contratos_proveedores.pdf',
        '📁 /IUGNA/Comunicaciones/Boletines_oficiales.docx'
    ];
    
    const fileList = document.getElementById('file-list');
    let index = 0;
    
    const interval = setInterval(() => {
        if (index < archivos.length) {
            const fileElement = document.createElement('div');
            fileElement.style.cssText = `
                margin: 5px 0;
                padding: 5px;
                background: rgba(255, 0, 0, 0.2);
                border-left: 3px solid #ff0000;
                animation: typing 0.5s ease-in;
            `;
            fileElement.innerHTML = `🔒 ENCRIPTADO: ${archivos[index]}`;
            fileList.appendChild(fileElement);
            
            // Sonido de alerta (si está disponible)
            try {
                const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
                audio.play().catch(() => {}); // Ignorar errores de audio
            } catch (e) {}
            
            index++;
        } else {
            clearInterval(interval);
            mostrarMensajeRescate();
        }
    }, 800);
}

// Mostrar mensaje de rescate
function mostrarMensajeRescate() {
    setTimeout(() => {
        const overlay = document.getElementById('ransomware-overlay');
        overlay.innerHTML = `
            <div style="text-align: center; max-width: 900px; padding: 20px;">
                <h1 style="color: #ff0000; font-size: 3em; margin-bottom: 20px; text-shadow: 2px 2px 4px #000;">
                    🔐 TODOS SUS ARCHIVOS HAN SIDO ENCRIPTADOS 🔐
                </h1>
                
                <div style="background: rgba(139, 0, 0, 0.9); padding: 30px; border-radius: 15px; margin: 20px 0; border: 2px solid #ff0000;">
                    <h2 style="color: #ffff00; margin-bottom: 20px;">💰 RESCATE REQUERIDO</h2>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0;">
                        <div style="background: rgba(0,0,0,0.7); padding: 15px; border-radius: 10px;">
                            <h3 style="color: #ff6666;">📊 Archivos Afectados</h3>
                            <ul style="text-align: left; color: #ffffff;">
                                <li>✅ 2,847 documentos PDF</li>
                                <li>✅ 1,293 hojas de cálculo</li>
                                <li>✅ 856 bases de datos</li>
                                <li>✅ 445 presentaciones</li>
                                <li>✅ 12,394 imágenes</li>
                            </ul>
                        </div>
                        
                        <div style="background: rgba(0,0,0,0.7); padding: 15px; border-radius: 10px;">
                            <h3 style="color: #ff6666;">⏰ Información del Rescate</h3>
                            <p style="color: #ffff00; font-size: 1.2em;"><strong>Cantidad: 50 Bitcoin</strong></p>
                            <p style="color: #ffffff;">≈ $2,000,000 USD</p>
                            <p style="color: #ff9999;">Tiempo límite: <span id="countdown">72:00:00</span></p>
                        </div>
                    </div>
                    
                    <div style="background: rgba(255, 68, 68, 0.2); padding: 20px; border-radius: 10px; margin: 20px 0; border: 1px solid #ff4444;">
                        <h3 style="color: #ffff00;">🚨 ADVERTENCIAS IMPORTANTES</h3>
                        <ul style="text-align: left; color: #ffffff;">
                            <li>⚠️ No intente restaurar archivos por su cuenta</li>
                            <li>⚠️ No contacte a las autoridades</li>
                            <li>⚠️ No apague el sistema</li>
                            <li>⚠️ Cualquier intento de descifrado destruirá los archivos</li>
                        </ul>
                    </div>
                    
                    <div style="background: rgba(0,0,0,0.8); padding: 15px; border-radius: 10px; margin: 20px 0;">
                        <h4 style="color: #00ff00;">💳 Dirección Bitcoin para el pago:</h4>
                        <p style="font-family: monospace; background: #000; padding: 10px; border-radius: 5px; color: #00ff00; font-size: 1.1em;">
                            1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
                        </p>
                    </div>
                </div>
                
                <div style="margin: 30px 0;">
                    <button onclick="mostrarDescifradoDemo()" 
                            style="background: #00aa00; color: white; padding: 20px 40px; 
                                   font-size: 20px; border: none; border-radius: 10px; 
                                   cursor: pointer; margin: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.3);">
                        🔓 DEMOSTRAR DESCIFRADO
                    </button>
                    
                    <button onclick="reiniciarDemo()" 
                            style="background: #666; color: white; padding: 20px 40px; 
                                   font-size: 20px; border: none; border-radius: 10px; 
                                   cursor: pointer; margin: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.3);">
                        🔄 REINICIAR DEMO
                    </button>
                </div>
                
                <div style="margin-top: 40px; padding: 20px; background: rgba(0,100,0,0.3); border-radius: 10px; border: 2px solid #00ff00;">
                    <h4 style="color: #00ff00;">ℹ️ INFORMACIÓN DE LA DEMOSTRACIÓN</h4>
                    <p style="color: #ffffff; font-size: 14px;">
                        Esta es una simulación educativa para demostrar cómo funciona el ransomware.<br>
                        No se han dañado archivos reales. Todos los datos están seguros.<br>
                        <strong>Propósito:</strong> Educación en ciberseguridad y concientización sobre amenazas.
                    </p>
                </div>
            </div>
        `;
        
        // Iniciar cuenta regresiva
        iniciarCuentaRegresiva();
        
    }, 2000);
}

// Simular cuenta regresiva
function iniciarCuentaRegresiva() {
    let horas = 72;
    let minutos = 0;
    let segundos = 0;
    
    const interval = setInterval(() => {
        segundos--;
        if (segundos < 0) {
            segundos = 59;
            minutos--;
            if (minutos < 0) {
                minutos = 59;
                horas--;
                if (horas < 0) {
                    clearInterval(interval);
                    document.getElementById('countdown').textContent = '⚠️ TIEMPO AGOTADO ⚠️';
                    document.getElementById('countdown').style.color = '#ff0000';
                    return;
                }
            }
        }
        
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.textContent = 
                `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
        }
    }, 1000);
}

// Demostrar proceso de descifrado
function mostrarDescifradoDemo() {
    const overlay = document.getElementById('ransomware-overlay');
    overlay.innerHTML = `
        <div style="text-align: center; max-width: 800px; padding: 20px;">
            <h1 style="color: #00ff00; font-size: 2.5em; margin-bottom: 20px;">
                🔓 PROCESO DE DESCIFRADO INICIADO
            </h1>
            
            <div style="background: rgba(0,100,0,0.2); padding: 20px; border-radius: 10px; margin: 20px 0;">
                <p style="color: #ffffff; font-size: 1.2em;">
                    En un escenario real, el descifrado solo sería posible con la clave correcta del atacante.
                </p>
            </div>
            
            <div id="decrypt-progress" style="background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; margin: 20px 0;">
                <h3 style="color: #00ff00;">Restaurando archivos...</h3>
                <div id="decrypt-files"></div>
            </div>
            
            <div style="margin: 30px 0;">
                <button onclick="completarDemo()" 
                        style="background: #0066cc; color: white; padding: 15px 30px; 
                               font-size: 18px; border: none; border-radius: 5px; 
                               cursor: pointer;">
                    COMPLETAR DEMOSTRACIÓN
                </button>
            </div>
        </div>
    `;
    
    // Simular descifrado
    const archivosDescifrar = [
        'Expedientes_cadetes.pdf',
        'Base_datos_personal.db',
        'Calificaciones_academicas.xlsx',
        'Documentos_administrativos.docx',
        'Planes_operacionales.pdf'
    ];
    
    const decryptFiles = document.getElementById('decrypt-files');
    let index = 0;
    
    const interval = setInterval(() => {
        if (index < archivosDescifrar.length) {
            const fileElement = document.createElement('div');
            fileElement.style.cssText = 'margin: 5px 0; color: #00ff00;';
            fileElement.innerHTML = `✅ RESTAURADO: ${archivosDescifrar[index]}`;
            decryptFiles.appendChild(fileElement);
            index++;
        } else {
            clearInterval(interval);
        }
    }, 1000);
}

// Completar demostración
function completarDemo() {
    const overlay = document.getElementById('ransomware-overlay');
    overlay.innerHTML = `
        <div style="text-align: center; max-width: 800px; padding: 40px;">
            <h1 style="color: #00ff00; font-size: 2.5em; margin-bottom: 30px;">
                ✅ DEMOSTRACIÓN COMPLETADA
            </h1>
            
            <div style="background: rgba(0,100,0,0.2); padding: 30px; border-radius: 15px; margin: 20px 0;">
                <h2 style="color: #ffff00; margin-bottom: 20px;">🎓 LECCIONES APRENDIDAS</h2>
                
                <div style="text-align: left; color: #ffffff;">
                    <h3 style="color: #00ff00;">Cómo prevenir ransomware:</h3>
                    <ul>
                        <li>✅ Mantener software actualizado</li>
                        <li>✅ Usar antivirus confiable</li>
                        <li>✅ Realizar backups regulares</li>
                        <li>✅ Capacitar al personal</li>
                        <li>✅ Implementar autenticación multifactor</li>
                        <li>✅ Segmentar la red</li>
                        <li>✅ Monitorear actividad sospechosa</li>
                    </ul>
                    
                    <h3 style="color: #ff6666; margin-top: 20px;">Señales de alerta:</h3>
                    <ul>
                        <li>⚠️ Emails sospechosos con enlaces</li>
                        <li>⚠️ Descargas no solicitadas</li>
                        <li>⚠️ Rendimiento lento del sistema</li>
                        <li>⚠️ Archivos con extensiones extrañas</li>
                        <li>⚠️ Mensajes de error inusuales</li>
                    </ul>
                </div>
            </div>
            
            <div style="margin: 30px 0;">
                <button onclick="reiniciarDemo()" 
                        style="background: #0066cc; color: white; padding: 20px 40px; 
                               font-size: 20px; border: none; border-radius: 10px; 
                               cursor: pointer; margin: 10px;">
                    🔄 REPETIR DEMOSTRACIÓN
                </button>
                
                <button onclick="cerrarDemo()" 
                        style="background: #666; color: white; padding: 20px 40px; 
                               font-size: 20px; border: none; border-radius: 10px; 
                               cursor: pointer; margin: 10px;">
                    ❌ CERRAR DEMO
                </button>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background: rgba(0,0,100,0.3); border-radius: 10px;">
                <p style="color: #ffffff; font-size: 14px;">
                    <strong>Recuerde:</strong> Esta demostración es solo para fines educativos.<br>
                    En caso de un ataque real, contacte inmediatamente al equipo de seguridad informática.
                </p>
            </div>
        </div>
    `;
}

// Reiniciar demostración
function reiniciarDemo() {
    const overlay = document.getElementById('ransomware-overlay');
    if (overlay) {
        overlay.remove();
    }
    
    // Recargar la página original
    location.reload();
}

// Cerrar demostración
function cerrarDemo() {
    const overlay = document.getElementById('ransomware-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Función para continuar la demostración desde la pantalla inicial
function continuarDemostracion() {
    mostrarMensajeRescate();
}

// Función para integrar con el login existente
function integrarConLogin() {
    // Modificar el comportamiento del login exitoso
    const originalLoginSuccess = window.iugnaDemo?.showLoginSuccess;
    
    if (window.iugnaDemo) {
        window.iugnaDemo.showLoginSuccess = function() {
            // Mostrar mensaje de login exitoso primero
            if (originalLoginSuccess) {
                originalLoginSuccess();
            }
            
            // Después de 3 segundos, iniciar la simulación de ransomware
            setTimeout(() => {
                iniciarSimulacionRansomware();
            }, 3000);
        };
    }
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Agregar botón de notificación en la página
    const demoButton = document.createElement('button');
    demoButton.innerHTML = '📢 NOTIFICACIÓN: Aumento Salarial Docente';
    demoButton.style.cssText = `
        position: fixed;
        top: 10px;
        left: 10px;
        background: #28a745;
        color: white;
        border: none;
        padding: 12px 18px;
        border-radius: 8px;
        cursor: pointer;
        z-index: 1000;
        font-size: 13px;
        font-weight: bold;
        box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        animation: pulse 2s infinite;
        transition: all 0.3s ease;
    `;
    
    // Agregar animación de pulso para llamar la atención
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { 
                transform: scale(1); 
                box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            }
            50% { 
                transform: scale(1.05); 
                box-shadow: 0 4px 12px rgba(40,167,69,0.4);
            }
            100% { 
                transform: scale(1); 
                box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Efecto hover
    demoButton.addEventListener('mouseenter', function() {
        this.style.background = '#218838';
        this.style.transform = 'scale(1.05)';
    });
    
    demoButton.addEventListener('mouseleave', function() {
        this.style.background = '#28a745';
        this.style.transform = 'scale(1)';
    });
    
    demoButton.onclick = iniciarSimulacionRansomware;
    document.body.appendChild(demoButton);
    
    // Integrar con el sistema de login existente
    integrarConLogin();
});

// Exportar funciones para uso externo
window.ransomwareDemo = {
    iniciar: iniciarSimulacionRansomware,
    reiniciar: reiniciarDemo,
    cerrar: cerrarDemo
};

