// Productos visibles, sin contar el bono de regalo que está en el menú.
const PRODUCTOS = 'a[href*="/producto/"]:not([href*="bono"]):visible';

// Cada módulo tiene su ruta y un elemento que demuestra que cargó bien.
export const ModulosLocators: Record<string, { ruta: string; contenido: string }> = {
  Zapatos: { ruta: '/categoria-producto/zapatos-mujer/', contenido: PRODUCTOS },
  Bolsos: { ruta: '/categoria-producto/bolsos-mujer/', contenido: PRODUCTOS },
  Cinturones: { ruta: '/categoria-producto/cinturones-mujer/', contenido: PRODUCTOS },
  Accesorios: { ruta: '/categoria-producto/accesorios-mujer/', contenido: PRODUCTOS },
  Outlet: { ruta: '/categoria-producto/outlet/', contenido: PRODUCTOS },
  PQRS: { ruta: '/pqrs/', contenido: 'role=button[name=/crear pqrs/i]' },
  'Mi cuenta': { ruta: '/mi-cuenta/', contenido: 'text=Ingresa a tu cuenta' },
  'Bonos de regalo': { ruta: '/producto/bono-de-regalo/', contenido: 'h1:has-text("Bono de regalo")' },
};
