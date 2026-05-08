# AGENT-FRONTEND.md - Angular 21.2.9

antes de saber todas las implementaciones tecnicas debes de tener en cuenta las especificaciones de diseño estipuladas en la siguiente skill

- **[SKILL.md](./frontend/.agents/skills/frontend-design/SKILL.md)** - Reglas de diseño

## Stack

- **Framework**: Angular 21.2.9
- **Gestión de estado**: NgRx (Store, Effects, Selectors)
- **Estilos**: Tailwind CSS
- **Formularios**: Reactivos con validación
- **HTTP**: HttpClient con interceptores
- **Rutas**: Angular Router con Guards

---

## Convenciones de Código

### Archivos

| Tipo | Naming |
|------|--------|
| Componentes | `product-list.component.ts` |
| Servicios | `product.service.ts` |
| Store Actions | `product.actions.ts` |
| Store Reducer | `product.reducer.ts` |
| Store Selectors | `product.selectors.ts` |
| Pipes | `base64.pipe.ts` |
| Guards | `auth.guard.ts` |
| Interceptors | `auth.interceptor.ts` |

### Naming

- **Componentes**: kebab-case (`product-list`)
- **Servicios**: kebab-case con sufijo `.service` (`auth.service.ts`)
- **Variables**: camelCase
- **Constantes**: UPPER_SNAKE_CASE
- **Interfaces**: PascalCase
- **Rutas**: kebab-case (`/products/:id`)

### NgRx

- **Actions**: tipo preciso, payloads tipados
- **Selectors**: memoizados, pequeños y compuestos
- **Effects**: manejo de errores centralizado
- **State**: inmutabilidad obligatoria

### Typescript

- Strict mode habilitado
- Tipado explícito obligatorio
- Interfaces para datos de API
- **PROHIBIDO**: `any` como tipo

---

## Patrones

### Feature Modules

```
src/app/features/
├── auth/
│   ├── components/
│   │   ├── login/
│   │   └── register/
│   ├── services/
│   │   └── auth.service.ts
│   └── store/
│       ├── auth.actions.ts
│       ├── auth.reducer.ts
│       └── auth.selectors.ts
├── products/
│   ├── components/
│   ├── services/
│   └── store/
├── cart/
│   ├── components/
│   ├── services/
│   └── store/
└── admin/
    ├── components/
    ├── services/
    └── store/
```

### NgRx Structure

```
store/
├── actions/
│   ├── product.actions.ts
│   └── cart.actions.ts
├── reducers/
│   ├── product.reducer.ts
│   └── cart.reducer.ts
├── effects/
│   ├── product.effects.ts
│   └── cart.effects.ts
├── selectors/
│   ├── product.selectors.ts
│   └── cart.selectors.ts
└── state.ts (interfaces)
```

### Base64 Pipe

- Pipe para decodificar IDs en templates
- Servicio para codificar/decodificar en lógica

### Interceptor de Auth

- Adjunta token JWT a cada request
- Maneja 401 automáticamente
- Refresca token si está por expirar

### Guard para Rutas Protegidas

```typescript
// core/guards/auth.guard.ts
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(
    private store: Store,
    private router: Router
  ) {}

  canActivate(): Observable<boolean> {
    return this.store.select(selectIsAuthenticated).pipe(
      map(isAuth => {
        if (!isAuth) {
          this.router.navigate(['/auth/login']);
          return false;
        }
        return true;
      })
    );
  }
}
```

### Admin Guard

```typescript
// core/guards/admin.guard.ts
@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(
    private store: Store,
    private router: Router
  ) {}

  canActivate(): Observable<boolean> {
    return this.store.select(selectUserRole).pipe(
      map(role => {
        if (role !== 'admin') {
          this.router.navigate(['/']);
          return false;
        }
        return true;
      })
    );
  }
}
```

---

## Prohibiciones

- **NO** modificar estado directamente (solo vía actions)
- **NO** HTTP calls en componentes (solo vía services)
- **NO** usar `.subscribe()` sin manejo de errores
- **NO** pasar datos sensibles en URL params
- **NO** estilos inline (solo Tailwind o CSS modular)
- **NO** `any` como tipo (tipado estricto)
- **NO** lógica de negocio en componentes (usar servicios)
- **NO** guardar token en localStorage sin encryptar

---

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts
│   │   │   │   └── admin.guard.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── services/
│   │   │   │   ├── api.service.ts
│   │   │   │   ├── base64.service.ts
│   │   │   │   └── jwt.service.ts
│   │   │   └── models/
│   │   │       ├── product.model.ts
│   │   │       ├── user.model.ts
│   │   │       └── order.model.ts
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   └── admin/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── button/
│   │   │   │   ├── input/
│   │   │   │   ├── card/
│   │   │   │   └── modal/
│   │   │   └── pipes/
│   │   │       └── base64.pipe.ts
│   │   └── store/
│   ├── assets/
│   └── environments/
├── tailwind.config.js
├── angular.json
└── package.json
```

---

## Testing

- **Unit**: Componentes y servicios
- **Integration**: Features completos
- **Tool**: Jest + Angular Testing Library

```bash
ng test --watch=false
ng test --include='**/products/**/*.spec.ts'
```

### Reglas

- Todo componente nuevo requiere spec
- Todo servicio nuevo requiere spec
- Tests deben ser idempotentes

---

## Estilo de Commits

```
feat: add product list component
fix: cart total calculation error
refactor: extract base64 service
docs: update API endpoints
test: add product filter tests
chore: update dependencies
```

---

## Rutas

| Path | Componente | Protegida | Rol |
|------|------------|-----------|-----|
| `/` | HomeComponent | No | - |
| `/products` | ProductListComponent | No | - |
| `/products/:id` | ProductDetailComponent | No | - |
| `/cart` | CartComponent | Sí | user, admin |
| `/auth/login` | LoginComponent | No | - |
| `/auth/register` | RegisterComponent | No | - |
| `/admin` | AdminDashboardComponent | Sí | admin |
| `/admin/products` | ProductManagementComponent | Sí | admin |
| `/admin/orders` | OrderManagementComponent | Sí | admin |

---

## Notas

- IDs de la API siempre llegan en base64
- Usar `Base64Pipe` en templates para mostrar
- Usar `Base64Service` en lógica para convertir
- Tailwind: solo clases utilitarias, sin CSS personalizado
- NgRx: acciones con payload, no modificar estado directo