# Guía de Simulación de Ransomware - Campus IUGNA

## ⚠️ ADVERTENCIA IMPORTANTE
Esta guía es exclusivamente para fines educativos, de capacitación en seguridad informática y demostraciones controladas. NO debe usarse para actividades maliciosas.

## 🎯 Objetivos de la Simulación

1. **Educación en Ciberseguridad**: Mostrar cómo funcionan los ataques de ransomware
2. **Concientización**: Demostrar la importancia de la seguridad informática
3. **Capacitación**: Entrenar al personal en identificación de amenazas
4. **Pruebas de Seguridad**: Evaluar la respuesta ante incidentes

## 📋 Escenarios de Simulación

### Escenario 1: Phishing con Página Falsa

**Objetivo**: Demostrar cómo los atacantes usan páginas falsas para robar credenciales

**Pasos**:
1. **Preparación**:
   - Sube la página a un dominio similar al real (ej: `iugna-campus.com` en lugar de `iugna.edu.ar`)
   - Configura un certificado SSL para parecer legítimo
   - Prepara emails de phishing convincentes

2. **Ejecución**:
   - Envía emails simulando ser del IUGNA
   - Incluye enlaces a la página falsa
   - Captura las credenciales ingresadas
   - Redirige a la página real después del login

3. **Demostración**:
   - Muestra cómo se capturan las credenciales
   - Explica cómo esto puede llevar a un ransomware

### Escenario 2: Simulación de Infección Post-Login

**Objetivo**: Mostrar qué pasa después de que el ransomware infecta el sistema

La funcionalidad ya está integrada en `assets/js/ransomware-demo.js`

### Escenario 3: Demostración de Ingeniería Social

**Objetivo**: Mostrar cómo los atacantes manipulan psicológicamente a las víctimas

**Técnicas a demostrar**:

1. **Urgencia**: "Su cuenta será suspendida en 24 horas"
2. **Autoridad**: "Mensaje oficial del Comando de Gendarmería"
3. **Miedo**: "Actividad sospechosa detectada en su cuenta"
4. **Curiosidad**: "Nuevo sistema de calificaciones disponible"

### Escenario 4: Simulación de Respuesta a Incidentes

**Objetivo**: Entrenar al equipo de TI en la respuesta ante ransomware

**Pasos**:
1. **Detección**: Simular alertas del sistema
2. **Contención**: Aislar sistemas afectados
3. **Evaluación**: Determinar el alcance del daño
4. **Recuperación**: Restaurar desde backups
5. **Lecciones aprendidas**: Mejorar las defensas

## 📊 Métricas a Recopilar

1. **Tasa de éxito del phishing**: % de usuarios que ingresan credenciales
2. **Tiempo de detección**: Cuánto tardan en reportar el incidente
3. **Respuesta del usuario**: Qué acciones toman después del "ataque"
4. **Efectividad de la capacitación**: Mejora en simulaciones posteriores

## 🎓 Objetivos Educativos

### Para Usuarios Finales:
- Identificar emails de phishing
- Verificar URLs antes de ingresar credenciales
- Reportar actividades sospechosas
- Importancia de contraseñas seguras

### Para Administradores:
- Implementar autenticación multifactor
- Monitoreo de seguridad en tiempo real
- Planes de respuesta a incidentes
- Backups y recuperación de desastres

## 🔒 Medidas de Seguridad Durante la Simulación

1. **Consentimiento**: Todos los participantes deben estar informados
2. **Ambiente controlado**: Solo en redes de prueba
3. **Documentación**: Registrar todos los pasos
4. **Reversibilidad**: Poder deshacer todos los cambios
5. **Supervisión**: Personal de seguridad presente

## 📝 Reporte Post-Simulación

### Incluir:
- Objetivos de la simulación
- Metodología utilizada
- Resultados obtenidos
- Vulnerabilidades identificadas
- Recomendaciones de mejora
- Plan de capacitación

## 🚨 Señales de Alerta para Enseñar

1. **URLs sospechosas**: Dominios similares pero incorrectos
2. **Certificados inválidos**: Advertencias del navegador
3. **Emails urgentes**: Presión para actuar rápidamente
4. **Solicitudes inusuales**: Pedir información sensible
5. **Errores ortográficos**: Mala redacción en comunicaciones

---

**RECORDATORIO**: Esta información es exclusivamente para educación en ciberseguridad y debe usarse de manera responsable y ética.

