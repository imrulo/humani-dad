# Kit del piloto · corte de noviembre de 2026

Base: `imrulo/humani-dad`, SHA `525fdc790f8a21eb7533c1c940cb324d9e063285`,
despliegue `dpl_FjqzCVMc7QChpnrhqQNQQ1vFXisR`. Tanto `package-lock.json`
(npm, formato 3) como `npm ci` resolvían Next y su preset ESLint a **16.2.7**.
El corte aplica la [publicación de seguridad de noviembre](https://nextjs.org/blog/november-2026-security-release):
estable 16.x ≥ 16.4.5. Se fija **16.4.6** (publicada el 9 de noviembre).
No es una evaluación de avisos de diciembre ni de todo el árbol npm.

## Reproducir el candidato

Desde un checkout limpio con Node 24 (runtime del proyecto) y npm:

```sh
npm ci
npm run check:next
npm ls next eslint-config-next react react-dom
npm test
npm run lint
npm run typecheck
npm run build
npx --no-install playwright install --with-deps chromium
npm run smoke
```

El guard comprueba copias de Next resueltas en el lock, incluidas las anidadas,
y las contrasta con los manifiestos en disco. Rechaza versiones previas al
mínimo, rangos y prereleases. CI repite el procedimiento con un token de lectura.
`npm run build` ejecuta también el guard mediante `prebuild`, incluido el build
de Vercel. No hay un paso de publicación en el workflow.

Playwright arranca el build en `127.0.0.1:4173`. Comprueba escritorio y móvil,
cambio de tema persistente, navegación, CTA sin enviar mensajes, metadatos,
OG de 1200×630, icono, ruta inexistente y errores de hidratación. Guarda las
capturas bajo `artifacts/playwright/`. Para usar Chrome ya instalado:
`CHROME_CHANNEL=chrome npm run smoke`.

Para Lighthouse, mantener `npm start -- --hostname 127.0.0.1 --port 4173`
en otra terminal y ejecutar `mkdir -p artifacts && npm run lighthouse`.
`CHROME_PATH` puede apuntar a Chrome si no se autodetecta. El informe móvil
está en `artifacts/lighthouse.json`. Las mediciones dependen del entorno;
no sustituyen métricas reales de usuarios.

### Evidencia local

En Node 24.23.0/npm 11.21.3: instalación limpia y guard OK, 3 pruebas unitarias,
ESLint y tipos sin errores, build estático y 4 pruebas Playwright aprobadas.
Capturas del mismo build: [escritorio claro](piloto-desktop.webp) y
[móvil oscuro](piloto-mobile.webp). Lighthouse 13.7.0 móvil en Chrome 157
contra `127.0.0.1`: rendimiento **95**, accesibilidad **100**, buenas prácticas
**100**, SEO **100**; LCP 2,8 s, TBT 70 ms, CLS 0. Son resultados de laboratorio
local, no pruebas contra la web de producción del dominio.

## Preview, piloto y reversión

1. Verificar por ID de proyecto (`prj_6AGC3Te59T1pyhisJV7d5ED3B5eo`), SHA y
   destino **Preview**, no solo por el nombre de la web. Usar la URL única del
   despliegue. Para repetir el smoke en una preview accesible:
   `SMOKE_BASE_URL=https://<preview-verificada>.vercel.app npm run smoke`.
   Si Vercel pide SSO, abrir el enlace con una sesión autorizada; no desactivar la protección.
2. Revisar la landing, las capturas, `/icon` y `/opengraph-image` en ese mismo
   origen. El HTML heredado declara `https://humani.dad` como canonical/base OG:
   comprobar la etiqueta no implica visitar ni administrar el dominio.
3. La promoción queda **bloqueada**: aunque el listado actual de dominios del
   proyecto Next solo muestra `humani-dad.vercel.app`, el despliegue de producción
   anterior enumera también `humani.dad` y `www.humani.dad`. La consulta directa
   de `humani.dad` identifica el proyecto Vite `humanidad`
   (`prj_Vn67qs49F3W58qTjkL3koxqeWOhn`). No promover ni restaurar aquel
   despliegue en bloque ni modificar DNS o alias. Una decisión posterior sobre
   el alias Next requiere piloto aceptado y destino sin colisión verificado.
4. Si el piloto falla, dejar producción tal cual y probar un nuevo commit en
   la rama; volver a la URL de preview anterior para comparar. Conservar SHA,
   ID, URL, salidas de CI y fotos de cada candidato por separado.
