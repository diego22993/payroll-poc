# 💸 US Payroll POC — Calculator & Engine

Una prueba de concepto (POC) full-stack para el cálculo de nómina (*Payroll*) en EE. UU., construida con un backend en **Express + TypeScript**, persistencia en **SQLite (`better-sqlite3`)**, un frontend interactivo en **React + Vite**, una suite de pruebas automatizadas con **Vitest + Allure Report** y despliegue continuo mediante **GitHub Actions**.

---

## 🚀 Vista Rápida del Proyecto

Este repositorio contiene:
1. **Engine Core (`payrollService.ts`):** Lógica pura de cálculo de impuestos federales y retenciones pre-tax.
2. **API Backend & Persistencia (`expressApp.ts` / `db.ts`):** Endpoint RESTful (`POST /api/payroll/calculate`) que procesa cálculos y audita cada transacción en SQLite mediante un script de inicialización (`init.sql`).
3. **Interfaz UI (`App.tsx`):** Calculadora interactiva responsiva alineada a principios modernos de UI/UX.
4. **Pruebas Automatizadas & Allure Report:** Tests unitarios, de integración API y E2E de BD. Incluye integración nativa con Allure para generar reportes gráficos interactivos y un entorno global de limpieza de datos (`clearDB`).
5. **Pipeline CI/CD (GitHub Actions):** Automatización de pruebas con Quality Gates, auditoría de seguridad y despliegues por etapas en ambientes de **DEV**, **QA** y **PROD** (con aprobación manual).

---

## 🛠️ Requisitos Previos

Asegurate de contar con lo siguiente instalado en tu equipo:
* **Node.js**: `v20.0.0` o superior.
* **npm**: `v10.0.0` o superior (incluido con Node).
* **Git**: Para clonar el repositorio.

---

## ⚙️ Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd payroll-poc