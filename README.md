# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.9.

## STACK TECNOLOGICO

- Framework: Angular 21.2.9
- Gestion de estado: NgRx (Store, Effects, Selectors)
- Estilos: Tailwind CSS
- Formularios: Reactivos con validacion
- HTTP: HttpClient con interceptores
- Rutas: Angular Router con Guards
- Testing: Jest + Angular Testing Library

## CONVENCIONES DE CODIGO

### Archivos

| Tipo | Naming | Ejemplo |
|------|--------|---------|
| Componentes | kebab-case | product-list.component.ts |
| Servicios | kebab-case + .service | product.service.ts |
| Store Actions | feature.actions.ts | product.actions.ts |
| Store Reducer | feature.reducer.ts | product.reducer.ts |
| Store Selectors | feature.selectors.ts | product.selectors.ts |
| Store Effects | feature.effects.ts | product.effects.ts |
| Pipes | kebab-case.pipe.ts | base64.pipe.ts |
| Guards | feature.guard.ts | auth.guard.ts |
| Interceptors | feature.interceptor.ts | auth.interceptor.ts |
| Models | nombre.model.ts | product.model.ts |
| Interfaces | nombre.interface.ts | api-response.interface.ts |

### Naming

- Componentes: kebab-case (product-list)
- Servicios: kebab-case con sufijo .service (auth.service.ts)
- Variables: camelCase (productList, isActive)
- Constantes: UPPER_SNAKE_CASE (API_BASE_URL, DEFAULT_TIMEOUT)
- Interfaces: PascalCase (Product, UserResponse)
- Clases: PascalCase (ProductService, CartComponent)
- Rutas: kebab-case (/products/:id, /admin/products)

### Typescript

- Strict mode habilitado en tsconfig.json
- Tipado explícito obligatorio (NO any)
- Interfaces para todos los datos de API
- Enums para valores fijos
- Generics para componentes reutilizables

### NgRx

- Actions: tipo preciso con payloads tipados
- Selectors: memoizados, pequeños y compuestos
- Effects: manejo de errores centralizado
- State: inmutabilidad obligatoria (usar spread operator)
- Crear archivo state.ts con interfaces del feature

### Formularios Reactivos

- FormControl con validacionesinline
- FormGroup para formularios complejos
- Validators: required, email, minLength, maxLength, pattern
- Mostrar errores en tiempo real
- Submit solo si form.valid

### CSS con Tailwind

- Solo clases utilitarias de Tailwind
- NO estilos inline
- NO archivos CSS sueltos (solo si es necesario para override)
- Componentes con @apply para reutilizacion
- Responsive: sm:, md:, lg:, xl:, 2xl:

## PATRONES

### Feature Modules

Estructura obligatoria por feature:

```
src/app/features/[FEATURE]/
├── components/
│   ├── [feature]-list/
│   │   ├── [feature]-list.component.ts
│   │   ├── [feature]-list.component.html
│   │   └── [feature]-list.component.spec.ts
│   ├── [feature]-detail/
│   │   └── ...
│   └── [feature]-form/
│       └── ...
├── services/
│   └── [feature].service.ts
├── store/
│   ├── [feature].actions.ts
│   ├── [feature].reducer.ts
│   ├── [feature].selectors.ts
│   └── [feature].effects.ts
├── models/
│   └── [feature].model.ts
├── guards/
│   └── [feature].guard.ts
└── index.ts (exports)
```

### Core Module

```
src/app/core/
├── guards/
│   ├── auth.guard.ts
│   └── admin.guard.ts
├── interceptors/
│   ├── auth.interceptor.ts
│   └── error.interceptor.ts
├── services/
│   ├── api.service.ts
│   ├── base64.service.ts
│   ├── jwt.service.ts
│   └── storage.service.ts
├── models/
│   ├── user.model.ts
│   ├── api-response.interface.ts
│   └── paginated-response.interface.ts
└── constants/
    └── api.constants.ts
```

### Shared Module

```
src/app/shared/
├── components/
│   ├── button/
│   ├── input/
│   ├── card/
│   ├── modal/
│   ├── loader/
│   ├── toast/
│   └── pagination/
├── pipes/
│   ├── base64.pipe.ts
│   └── truncate.pipe.ts
└── directives/
    └── loading.directive.ts
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
