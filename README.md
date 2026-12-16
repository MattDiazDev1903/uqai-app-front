# UQAI App – Frontend

Aplicación web desarrollada con **Angular 21** y **PrimeNG 21** para la gestión de cuentas bancarias, pagos a comercios, devoluciones y consulta de movimientos.

## Requisitos previos

- Node.js 20+
- npm 11+
- Backend (`uqai-app-back`) ejecutándose en `http://localhost:8080`

## Configuración de variables de entorno

1. Copia el archivo de ejemplo si aún no tienes `.env`:

```bash
cp .env.example .env
```

2. Configura la URL base de la API en `.env`:

```env
API_BASE_URL=http://localhost:8080/api
```

Al ejecutar `npm start` (o manualmente `npm run env:sync`), el script `scripts/sync-env.mjs` sincroniza `API_BASE_URL` hacia `src/environments/environment.development.ts`.

## Comandos principales

```bash
# Instalar dependencias
npm install

# Sincronizar .env e iniciar servidor de desarrollo (http://localhost:4200)
npm start

# Compilar para producción
npm run build

# Ejecutar pruebas unitarias
npm test
```

## Estructura del proyecto

```text
src/
├── environments/               # Configuración de entornos (development / production)
└── app/
    ├── core/
    │   ├── config/             # API_BASE_URL
    │   ├── models/             # Interfaces y tipos del dominio bancario
    │   └── services/           # Servicios HTTP (Customer, Account, Merchant, Payment, Refund, Movement)
    └── features/
        ├── accounts/           # Consulta de cuentas y saldos
        ├── payments/           # Registro de pagos y devoluciones
        └── movements/          # Historial de movimientos por cuenta
```
