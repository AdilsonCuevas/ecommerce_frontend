# AGENT.md - Tienda Virtual Ecommerce

## Overview

Proyecto de tienda virtual con Angular y Laravel. Cada layer tiene su propio archivo de configuración:

ejecutar en un subagente de ai el agent-frontend.md 
ejecutar en un segundo subagente de ai el agent-backend.md

- **[agent-frontend.md](./agent-frontend.md)** - Reglas para desarrollo Angular
- **[agent-backend.md](./agent-backend.md)** - Reglas para desarrollo Laravel

---

## Stack Tecnológico

| Layer | Tecnología |
|-------|-------------|
| Frontend | Angular 21.2.9 + NgRx + Tailwind CSS |
| Backend | Laravel 12.0 + PostgreSQL (UUID) |
| Auth | JWT (tymon/jwt-auth) |
| API | RESTful con recursos anidados |

---

## Reglas Globales

### IDs
- Todos los IDs expuestos al frontend deben estar en **base64**
- Backend usa UUIDs internamente, nunca exponerlos directamente

### Testing
- Todo feature nuevo requiere tests
- Mínimo 70% coverage en backend
- Tests deben ser idempotentes


## Notas Adicionales

- **Sin pagos online** por ahora
- Control de stock implementado
- Catálogo minimalista de productos
- Panel admin con acceso restringido (rol admin)
- Carrito de compras funcional