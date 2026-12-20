# MVP Capital Corp Inmobiliaria — clon web + agente virtual "Sofía"

Fecha: 2026-12-19
Autor: Conexis Corp (Juan Carlos González) con Claude Code

## 1. Objetivo

Construir un MVP de alto impacto para presentar a CAPITAL Corporación Inmobiliaria (Santa Cruz, Bolivia), cliente potencial de Conexis Corp. El MVP debe mostrar cómo se vería su sitio web con:

1. Inventario de propiedades reales cargado (el sitio oficial `capitalcorp.com.bo` no tiene ninguna propiedad publicada en Venta/Alquiler/Anticrético hoy, según el informe comercial del 16-dic-2026 y la propuesta del 17-dic-2026).
2. Un agente virtual ("Sofía") que atiende consultas sobre la inmobiliaria y sus propiedades, y agenda/reagenda/cancela visitas, con recordatorios simulados.

Es un MVP de demostración, no el sitio real de CAPITAL ni un producto en producción. Mismo espíritu que el MVP previo de Clínica Los Ángeles (`/Volumes/Crucial_X6/Proyectos_desarrollo/Clinica_Los_Angeles/`), que sirve de referencia directa de patrón técnico y de UX.

## 2. Fuentes usadas

- `Informe_Comercial_CAPITAL_ConexisCorp_16-12-2026.docx` — diagnóstico y oportunidad comercial.
- `Propuesta Capital Corp - Atencion digital y CRM para corredores.docx` — propuesta formal, cifras, hallazgos de diagnóstico por canal.
- Snapshot de Wayback Machine de `https://capitalcorp.com.bo/` (2026-08-10, el sitio en vivo devuelve 429 a scraping): branding, logo, menú, textos reales, tema WordPress "ClassifiedEngine".
- InfoCasas Bolivia (`infocasas.com.bo`) — 26 propiedades reales en venta/alquiler en Santa Cruz de la Sierra, usadas como base de datos para elegir 10.
- MVP de referencia: Clínica Los Ángeles (estructura de archivos, patrón de widget de chat, Dockerfile de despliegue).

## 3. Alcance del sitio (clon)

Sitio estático de una sola página (`index.html` + `css/style.css` + `js/app.js` + `img/`), con branding real de CAPITAL:

- **Paleta**: dorado/amarillo `#ffd301` (acento de marca, viene del logo), azul `#3784c5`/`#428bca` (secundario), navy/negro para header y footer, blanco de fondo.
- **Logo**: marca "C" dorada + wordmark "CAPITAL" (recreado en SVG/CSS a partir del logo real descargado, con fallback de texto si no carga).
- **Header/nav**: Inicio, Nosotros, Corredores, Propiedades, Servicios, Contacto.
- **Hero**: buscador simulado (Venta / Alquiler + tipo de inmueble), con CTA para abrir el chat. Anticrético no es un filtro del buscador/grid (ninguna de las 10 propiedades es anticrético); se mantiene únicamente como tema de FAQ que Sofía explica en el chat y deriva a WhatsApp.
- **Sección Propiedades**: grid de 10 tarjetas con filtro por operación (Venta/Alquiler) y tipo (Casa, Departamento, Terreno, Oficina, Local Comercial). Cada tarjeta: foto, título, precio, zona, m², dormitorios/baños, botón "Agendar visita" (abre el chat precargado con esa propiedad).
- **Detalle de propiedad**: al hacer click en una tarjeta se abre un modal overlay (mismo patrón que el modal admin de Clínica Los Ángeles) con galería (1-3 fotos de stock), descripción, specs completas, corredor asignado (demo) y botón de agendar.
- **Sección Nosotros**: texto real adaptado (11 socios fundadores, afiliados a CAINCRUZ Nº R-115, Santa Cruz de la Sierra).
- **Sección Corredores**: 4-5 corredores demo con nombre, foto (avatar iniciales, como en Clínica Los Ángeles), zona asignada.
- **Sección Servicios**: Compra y venta, Alquiler, Anticrético, Administración de propiedades, Asesoramiento en inversiones, Formación de corredores (igual a los servicios reales publicados).
- **Contacto**: WhatsApp +591 74166111, correo `contacto@capitalcorp.com.bo` (reales, tomados del sitio), dirección genérica Santa Cruz de la Sierra, formulario de contacto (no funcional, mismo patrón que Clínica Los Ángeles).
- **Footer**: enlaces, redes sociales (Facebook/Instagram/LinkedIn/YouTube/X/WhatsApp), aviso legal de que es un prototipo de Conexis Corp.
- **Cinta superior "demo"**: igual que en Clínica Los Ángeles, aclarando que es un prototipo, cerrable.
- **Imágenes**: fotos de stock libres de regalías (Unsplash, licencia sin atribución requerida), una por tipo de propiedad/estilo, descargadas y servidas localmente desde `img/`. No se reutilizan fotos de InfoCasas ni de otras inmobiliarias.

### Las 10 propiedades (datos reales de Santa Cruz, vía InfoCasas, recontextualizadas como inventario de CAPITAL)

| # | Tipo | Operación | Zona | Precio | m² | Hab/Baños |
|---|------|-----------|------|--------|----|----|
| 1 | Casa en condominio | Venta | Urubó (Sta. Cruz de la Colina) | $169.000 | 144 m² (350 m² terreno) | 3/3 |
| 2 | Casa con piscina | Venta | Zona Norte (Av. Banzer) | $340.000 | 270 m² (330 m² terreno) | 3/3 |
| 3 | Departamento de lujo | Venta | Las Palmas (Ed. Santorini) | $610.000 | 370 m² | 3/3 |
| 4 | Terreno (condominio golf) | Venta | Urubó Golf Módulo 2A | $165.000 | 995 m² | — |
| 5 | Terreno comercial | Venta | Equipetrol (Barrio Sirari) | $502.000 | 418 m² | — |
| 6 | Departamento amoblado | Alquiler | Equipetrol Norte (Torre Platinum I) | $500/mes | 70 m² | 1/1 |
| 7 | Departamento amplio | Alquiler | Zona Sur (Jardín del Sur) | $410/mes | 131 m² | 3/2 |
| 8 | Casa | Alquiler | Urubó (Villa Bonita) | $640/mes | 310 m² | 4/3 |
| 9 | Oficina + depósito | Alquiler | Zona Oeste | $875/mes | 200 m² | 6 amb./2 |
| 10 | Local comercial | Alquiler | Equipetrol | $1.000/mes | 100 m² | — |

Precios/zonas/m² son reales (fuente InfoCasas); se presentan como inventario propio de CAPITAL para la demo, sin atribuir las fotos originales. Cada propiedad lleva un corredor demo asignado por zona.

## 4. Agente virtual "Sofía" (widget de chat, sin backend)

Mismo patrón técnico que "Ángela" en Clínica Los Ángeles: motor de reglas en `js/app.js`, 100% cliente, persistencia en `localStorage`, sin llamadas de red ni API keys.

**Capacidades:**

1. **FAQ**: servicios de CAPITAL, cómo funciona el anticrético en Bolivia (explicación general), zonas que cubre, horarios/contacto, derivación a WhatsApp real.
2. **Clasificación de contacto**: detecta si el usuario es comprador, arrendatario, propietario (vende/arrienda/administración) o inversionista, y pregunta tipo de inmueble, zona y presupuesto — igual que la tabla de calificación del informe comercial. La rama "propietario" (quiere publicar/vender/alquilar su inmueble, o es cliente de administración) no tiene flujo de publicación en este MVP: Sofía recoge los datos básicos y deriva a WhatsApp real para que un corredor humano continúe.
3. **Búsqueda de propiedades en el chat**: filtra las 10 propiedades cargadas por operación/tipo/zona/presupuesto aproximado y las presenta como opciones rápidas con botón "Agendar visita".
4. **Agendar visita**: propiedad → fecha (próximos días hábiles) → hora disponible (simulada, con huecos ya "ocupados" determinísticos como en Clínica Los Ángeles) → nombre → WhatsApp → resumen → confirmación. Asigna el corredor demo de esa propiedad/zona.
5. **Ver / cancelar / reagendar** visitas por número de WhatsApp (busca en `localStorage`).
6. **Recordatorio simulado** 24h antes (botón que dispara un toast estilo notificación de WhatsApp, no un envío real).
7. **Derivación a humano**: botón que abre WhatsApp real de CAPITAL para casos complejos (negociación, temas legales), igual que la recomendación del informe de "separar lo complejo de lo simple".
8. **Panel admin discreto** (enlace de bajo perfil en el footer, como en Clínica Los Ángeles): ver visitas registradas en esta demo y botón de reset.

No se promete disponibilidad en tiempo real, integración CRM real, ni asesoría legal/financiera — coherente con la sección "Lo que NO debemos prometer todavía" del informe comercial.

## 5. Arquitectura técnica

- Sitio estático: `index.html`, `css/style.css`, `js/app.js`, `img/*.jpg` (fotos de stock descargadas).
- Sin build step, sin dependencias de npm, sin frameworks — igual que Clínica Los Ángeles.
- `Dockerfile`: `nginx:alpine` sirviendo los archivos estáticos (copiado del patrón de Clínica Los Ángeles).
- Repo git local en `/Volumes/Crucial_X6/Proyectos_desarrollo/Capital_Corp_Inmobiliaria` (nuevo, inicializado para este trabajo).

## 6. Despliegue

Mecanismo confirmado por inspección directa del VPS (`ssh conexiscorp-vps`), replicando el patrón ya usado para Clínica Los Ángeles (`cla.conexiscorp.com`, proyecto Coolify `clinica-los-angeles-demo`):

1. **Repositorio**: push del repo local a un repo nuevo en GitHub (`juankgt/capital-corp-mvp`, privado) vía `gh repo create`. Coolify despliega leyendo de un repo git, no de archivos sueltos.
2. **Coolify**: crear un proyecto/aplicación nueva tipo "Dockerfile" en Coolify (API en `http://2.24.193.1:8000`, sesión abierta en Kapture) apuntando a ese repo, build pack Dockerfile. No hace falta configurar dominio TLS en Coolify/Traefik para este sitio (la exposición pública es vía Cloudflare Tunnel, no vía Traefik), pero se deja el dominio `capitalcorp.conexiscorp.com` anotado en el recurso por prolijidad.
3. **Red docker**: el contenedor desplegado queda en la red `coolify` (bridge), con una IP interna asignada por Docker (ej. `172.16.1.x`) — se obtiene con `docker inspect` tras el deploy.
4. **Cloudflare Tunnel**: el túnel ya existe y corre como servicio systemd (`cloudflared.service`) en el VPS, con reglas de ingress en `/etc/cloudflared/config.yml` (una por subdominio, apuntando a `http://<ip-interna>:<puerto>`, igual que la entrada ya existente `cla.conexiscorp.com -> http://172.16.1.26:80`). Se agrega una entrada nueva `capitalcorp.conexiscorp.com -> http://<ip-del-contenedor>:80` antes de la regla catch-all `http_status:404`, y se recarga el servicio (`systemctl reload cloudflared` o restart si reload no aplica cambios de ingress).
5. **Verificación**: `curl` al endpoint público y revisión visual antes de dar por terminado.
6. No se expone ningún dato real de CAPITAL más allá de lo ya público (logo, textos institucionales, contacto); las propiedades son datos de mercado reencuadrados para la demo, no inventario confirmado por CAPITAL.

Riesgo conocido y aceptado: la IP interna del contenedor puede cambiar si Coolify recrea el contenedor en un futuro re-deploy, lo que requeriría actualizar la regla de `cloudflared` — mismo riesgo operativo que ya existe hoy para `cla.conexiscorp.com`, no se resuelve en este MVP.

## 7. Fuera de alcance (explícito)

- Cualquier backend real, base de datos, o integración con CRM/WhatsApp Business real.
- Autenticación de usuarios, panel de corredores real.
- Disponibilidad de horarios o inventario en tiempo real.
- SEO/indexación (el sitio debe llevar `noindex, nofollow`, igual que Clínica Los Ángeles).
