# 💸 US Payroll POC — Calculator & Engine

Una prueba de concepto (POC) full-stack para el cálculo de nómina (*Payroll*) en EE. UU., construida con un backend en **Express + TypeScript**, un frontend interactivo en **React + Vite**, y una suite de pruebas automatizadas impulsada por **Vitest**.

---

## 🚀 Vista Rápida del Proyecto

Este repositorio contiene:
1. **Engine Core (`payrollService.ts`):** Lógica pura de cálculo de impuestos federales y retenciones pre-tax.
2. **API Backend (`server.ts` / `expressApp.ts`):** Endpoint RESTful (`POST /api/payroll/calculate`) encargado de procesar peticiones.
3. **Interfaz UI (`App.tsx`):** Calculadora interactiva responsiva alineada a principios modernos de diseño de interfaces.
4. **Pruebas Automatizadas:** Unitarias e integración de API.

---

## 🛠️ Requisitos Previos

Asegurate de contar con lo siguiente instalado en tu equipo:
* **Node.js**: `v18.0.0` o superior.
* **npm**: `v9.0.0` o superior (incluido con Node).
* **Git**: Para clonar el repositorio.

---

## ⚙️ Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd payroll-poc