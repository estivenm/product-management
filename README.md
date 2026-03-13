# Product Management

Aplicación de gestión de productos construida con Angular 21,
Signals y TailwindCSS.

## Stack

- Angular 21 (standalone components, new control flow)
- Signals para manejo de estado
- Zod para validación de respuestas
- Vitest como test runner
- TailwindCSS

## Estructura

Toda la funcionalidad vive dentro de `src/app/features/products/`
organizada por responsabilidad:
```
products/
├── models/       # interfaz, DTO, mapper y validación con Zod
├── services/     # llamada HTTP (mock con delay)
├── state/        # store con Signals
├── components/   # filters, list, item, counter
├── pages/        # ProductPageComponent (orquestador)
└── mocks/        # datos de prueba
```

Se eligió esta estructura porque cada feature queda autocontenida.
Si mañana hay que extraer productos como microfrontend o
simplemente borrar el feature, todo está en una sola carpeta
sin dejar residuos en `core/` o `shared/`.

Los imports usan path aliases en `tsconfig.json`
(`@products/models/*`, `@products/state/*`, etc.)
en lugar de barrel files.

## Componentes

Se usó el patrón Smart / Dumb.
Solo `ProductPageComponent` conoce el store;
los demás reciben datos por `input()` y emiten cambios
por `output()`.

| Componente | Tipo | Qué hace |
|---|---|---|
| `ProductPageComponent` | Smart | Inyecta el store y conecta los eventos con el estado |
| `ProductFiltersComponent` | Dumb | Input de búsqueda + checkbox de disponibilidad |
| `ProductListComponent` | Dumb | Itera y renderiza la tabla |
| `ProductItemComponent` | Dumb | Una fila de la tabla (selector de atributo sobre `<tr>`) |
| `ProductCounterComponent` | Dumb | Muestra "X de Y productos" |

El store se provee en `ProductPageComponent` con `providers: [ProductStore]`,
no en root. Así el estado se limpia al salir de la ruta.

`ProductItemComponent` usa selector de atributo (`[app-product-item]`)
para aplicarse directo sobre `<tr>` sin romper la semántica de la tabla.

## Estado con Signals

El store tiene tres signals base y dos derivados:
```typescript
// Fuentes de verdad
private readonly _products      = toSignal(inject(ProductService).getProducts(), { initialValue: [] });
private readonly _nameFilter    = signal('');
private readonly _onlyAvailable = signal(false);

// Derivados
readonly filteredProducts = computed(() => ...);
readonly resultCount      = computed(() => this.filteredProducts().length);
```

`toSignal()` convierte el Observable del servicio en un signal.
Los `computed()` se recalculan solo cuando cambian sus dependencias.
Los signals de escritura se exponen como `asReadonly()` para forzar
que las mutaciones pasen por los métodos del store.

## Rendimiento

- `OnPush` en todos los componentes.
- `debounceTime(300)` + `distinctUntilChanged()` en el filtro de nombre
  para no recalcular en cada tecla.
- `takeUntilDestroyed()` para limpiar la suscripción sin `ngOnDestroy`.
- `track product.id` en `@for` para reutilizar nodos DOM.

Si la lista creciera a miles de productos, el siguiente paso sería
virtual scrolling con `@angular/cdk/scrolling` para renderizar
solo las filas visibles.

## Validación y capa de datos

La API responde en `snake_case`; el dominio trabaja en `camelCase`.
Un mapper se encarga de la conversión:
```
ProductDto { is_available } → productMapper.fromDto() → Product { available }
```

La respuesta se valida con Zod antes de mapear.
El servicio tiene la llamada HTTP preparada para cambiar
el mock por una API real sin tocar el store ni los componentes.

## Testing

Se usa Vitest con `@angular/build:unit-test`.

**Store** — se mockea el servicio con `of(MOCK)` para aislar
la lógica de filtrado:
```typescript
it('should filter by name', () => {
  store.setNameFilter('laptop');

  expect(store.filteredProducts().every(p =>
    p.name.toLowerCase().includes('laptop')
  )).toBe(true);
});

it('should combine both filters', () => {
  store.setNameFilter('laptop');
  store.setOnlyAvailable(true);

  const results = store.filteredProducts();
  expect(results.every(p =>
    p.name.toLowerCase().includes('laptop') && p.available
  )).toBe(true);
});
```

**Componente (counter)** — se prueba como caja negra
usando `data-testid` para no acoplarse a clases CSS:
```typescript
it('should display the correct count', () => {
  fixture.componentRef.setInput('filtered', 5);
  fixture.componentRef.setInput('total', 15);
  fixture.detectChanges();

  const el = fixture.nativeElement.querySelector('[data-testid="count"]');
  expect(el.textContent).toContain('5');
  expect(el.textContent).toContain('15');
});
```

## Microfrontends (conceptual)

Si esta funcionalidad formara parte de una arquitectura
de microfrontends con un MFE de productos, uno de carrito
y uno de perfil:

**Integración**: se usaría `@angular-architects/module-federation`
con Webpack 5. Cada MFE expone sus rutas como remote
y el shell las carga dinámicamente con `loadRemoteModule()`.

**Despliegue**: cada MFE tiene su propio repo y pipeline CI/CD.
Los bundles se publican en rutas independientes del CDN.
El shell apunta a los `remoteEntry.js` de cada MFE,
así que un equipo puede desplegar sin afectar a los demás.

**Comunicación entre MFEs**: Custom Events del DOM para
eventos simples (ej: productos dispara `addToCart`, carrito escucha).
Para estado compartido como la sesión del usuario,
un paquete npm común con un servicio singleton.

**Por qué esta feature está preparada**:
lazy loading por rutas, estado encapsulado a nivel de componente
(no en root), sin dependencias cruzadas con otros features,
y path aliases que se actualizan fácilmente al extraer.

## Cómo ejecutar
```bash
npm install
npm start       # http://localhost:4200
npm test
npm run build
```
