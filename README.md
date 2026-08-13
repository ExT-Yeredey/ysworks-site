# YSWorks Website

Código público de [ysworks.dev](https://ysworks.dev), la web profesional de
Yeredey Suárez para automatización práctica con IA y sistemas web.

## Características

- Sitio estático construido con Astro.
- Diseño adaptable para móvil, tableta y escritorio.
- Navegación accesible mediante teclado.
- Compatibilidad con `prefers-reduced-motion`.
- Metadatos SEO, sitemap, robots y página 404 propia.
- Cabeceras de seguridad para el despliegue estático.
- Sin base de datos, autenticación, pagos ni formularios activos.

## Tecnologías

- Astro
- TypeScript
- CSS
- Motion
- Cloudflare Pages

## Desarrollo local

Requiere Node.js 22.12 o posterior.

```sh
npm ci
npm run dev
```

Compilación de producción:

```sh
npm run build
```

La salida estática se genera en `dist/`.

## Estructura

```text
src/components/  Componentes de interfaz y layout
src/layouts/     Plantilla HTML y metadatos comunes
src/pages/       Rutas públicas
src/styles/      Tokens, tema y estilos globales
public/          Assets y configuración estática
```

## Seguridad y privacidad

Este repositorio contiene únicamente el código necesario para la web pública.
No incluye infraestructura privada, secretos, datos de clientes ni sistemas
internos. Consulta [SECURITY.md](SECURITY.md) para comunicar una vulnerabilidad.

## Estado

Sitio público activo. El área de clientes mostrada en la web es una vista previa
no funcional y no implementa autenticación ni almacena datos.

## Licencia

MIT. Consulta [LICENSE](LICENSE).

