# UQAI App – Frontend

Aplicación web desarrollada con **Angular 21** (componentes standalone) y **PrimeNG 21** para la gestión de cuentas bancarias, pagos a comercios, devoluciones y consulta de movimientos.

## Requisitos previos

- Node.js 20+
- npm 11+
- Backend (`uqai-app-back`) ejecutándose en `http://localhost:8080`

## Configuración de variables de entorno

1. Copia el archivo de ejemplo si aún no tienes `.env`:

```bash
cp .env.example .env
```

2. Ajusta la URL base de la API en `.env`:

```env
API_BASE_URL=http://localhost:8080/api
```

Al ejecutar `npm start` o `npm run build` (o manualmente `npm run env:sync`), el script [`scripts/sync-env.mjs`](./scripts/sync-env.mjs) genera automáticamente `src/environments/environment.ts` y `src/environments/environment.development.ts` (excluidos de Git).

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

## Funcionalidades implementadas

- **Selector global de cliente** en la barra superior para cambiar entre los titulares disponibles.
- **Cuentas y Pagos (`/accounts`)**:
  - Grid de cards con las cuentas del cliente y su saldo disponible.
  - Diálogo **Realizar Pago** (accesible globalmente o desde una cuenta) para elegir cuenta origen, comercio y monto, con validación de saldo y actualización automática.
  - Listado de pagos de la cuenta seleccionada con filas expandibles para consultar sus devoluciones y crear devoluciones totales o parciales sin exceder el monto original.
- **Movimientos (`/movements`)**:
  - Consulta cronológica de movimientos (`PAGO` | `DEVOLUCION`) por cuenta, accesible desde el menú principal o directamente desde cada card de cuenta.

## Estructura del proyecto

```text
scripts/
└── sync-env.mjs                # Sincroniza .env hacia src/environments/
src/
├── environments/               # Generado automáticamente desde .env (ignorado en Git)
└── app/
    ├── core/
    │   ├── config/             # API_BASE_URL
    │   ├── models/             # Interfaces y tipos del dominio bancario
    │   └── services/           # Servicios HTTP (Customer, Account, Merchant, Payment, Refund, Movement)
    └── features/
        ├── accounts/           # Cuentas, saldos, pagos y devoluciones
        └── movements/          # Historial de movimientos por cuenta
```
