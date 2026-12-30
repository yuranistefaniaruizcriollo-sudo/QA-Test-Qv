## Instalar

Requiere Node.js 20 o superior y conexión desde Colombia.

```
npm install
npx playwright install chromium
```

## Ejecutar

| Comando | Qué ejecuta |
| --- | --- |
| `npm run test:cuenta` | Registro y modificación de datos |
| `npm run test:modulos` | Los 8 módulos |
| `npm run test:compra` | Compra hasta el paso de pago |
| `npm test` | Todo |

Para un solo escenario se usa una palabra de su título:

```
npx cucumber-js --name Registro
```

El resultado queda en `reports/reporte.html`, con una captura por escenario.

## Si aparece "AMBIENTE" (403)

El sitio bloquea la conexión por un rato cuando recibe muchas visitas seguidas. No es una falla de la prueba. Se recomienda ejecutar por grupos, con unos minutos entre uno y otro, en lugar de `npm test`.