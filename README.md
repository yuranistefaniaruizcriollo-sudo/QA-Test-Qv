# Prueba-Qv: automatización de bon-bonite.com

Pruebas con Playwright, TypeScript y Cucumber (Gherkin en español), con Page Object Model separado por capas.

## Ejecutar

Requiere Node.js 20 o superior y conexión desde Colombia.

```
npm install
npx playwright install chromium
npm test
```

Por escenario: `npm run test:cuenta`, `npm run test:modulos` o `npm run test:compra`.

El resultado queda en `reports/reporte.html`, con una captura por escenario.

## Carpetas

| Carpeta | Contenido |
| --- | --- |
| `features` | Los escenarios en Gherkin |
| `steps` | Conecta cada frase del feature con el código. `hooks.ts` abre y cierra el navegador |
| `actions` | Lo que hace el usuario |
| `validations` | Lo que se comprueba |
| `locators` | Cómo se encuentra cada elemento |
| `data` | Datos de prueba |

La compra llega hasta el paso de pago y no confirma la orden, porque el sitio es producción.
