# NexCloud – Arquitectura de Microservicios

Este proyecto toma la landing page de **NexCloud** (`Pagina_Web`) y la transforma en una arquitectura completa y desacoplada de microservicios, basada en el estándar implementado en `ecored-microservicios`.

---

## 🏛️ Arquitectura del Sistema

```
[ Navegador del Usuario ]
          │
          ▼
┌────────────────────────────────────────────────────────┐
│              NexCloud Frontend (React 19)              │
│       (Servido por Nginx en puerto 8084 o Vite en 5173)│
│  • Landing Page (Hero, Servicios, Stats, Contacto)     │
│  • Autenticación Firebase (Email/Pass + Google)        │
│  • Dashboard Privado para ver Leads/Mensajes           │
└────────────────────────────────────────────────────────┘
          │ (Consume exclusivamente http://127.0.0.1:8080/api)
          ▼
┌────────────────────────────────────────────────────────┐
│             API Gateway (Express HTTP Proxy)           │
│                   (Puerto 8080)                        │
└──────────────────┬─────────────────┬───────────────────┘
                   │                 │
         /api/contacts               /api/services & /api/metrics
                   ▼                                   ▼
┌──────────────────────────────────┐ ┌──────────────────────────────────┐
│         Contact Service          │ │         Catalog Service          │
│          (Puerto 8081)           │ │          (Puerto 8082)           │
│  • Persiste y lista los mensajes │ │  • Expone catálogo de servicios │
│    del formulario de contacto.   │ │  • Expone métricas en tiempo     │
│  • Modelo: Contact               │ │    real (SLA, incidentes, etc.)  │
└─────────────────┬────────────────┘ └─────────────────┬────────────────┘
                  │                                    │
                  └─────────────────┬──────────────────┘
                                    ▼
                 ┌──────────────────────────────────────┐
                 │       MongoDB Atlas Cluster          │
                 │   Base de datos: "nexcloud_db"       │
                 │  • Colección: contacts               │
                 │  • Colección: services               │
                 └──────────────────────────────────────┘
```

---

## 🚀 Cómo Ejecutar el Proyecto

### Opción 1: Con Docker Compose (Recomendada / Contenedores)

1. Abre una terminal en la raíz del proyecto:
   ```bash
   cd "C:\Users\NITRO\Documents\Universidad\Sexto_Semestre\Portafolios e Infraestructura\Trabajos\Código\nexcloud-microservicios"
   ```
2. Construye y levanta todos los contenedores:
   ```bash
   docker compose up --build
   ```
3. Accede en tu navegador:
   - **Frontend Web:** `http://localhost:8084`
   - **API Gateway Health:** `http://localhost:8080/api/health`
   - **Contact Service:** `http://localhost:8081/contacts`
   - **Catalog Service:** `http://localhost:8082/services`

---

### Opción 2: Ejecución Local en Desarrollo (NPM)

Puedes abrir 4 terminales independientes:

1. **Microservicio de Contactos:**
   ```bash
   cd services/contact-service
   npm install
   npm start
   # Corre en http://127.0.0.1:8081
   ```

2. **Microservicio de Catálogo y Métricas:**
   ```bash
   cd services/catalog-service
   npm install
   npm start
   # Corre en http://127.0.0.1:8082
   ```

3. **API Gateway:**
   ```bash
   cd api-gateway
   npm install
   npm start
   # Corre en http://127.0.0.1:8080
   ```

4. **Frontend React:**
   ```bash
   cd frontend
   npm install
   npm run dev
   # Corre en http://127.0.0.1:5173
   ```

---

## 🔐 Autenticación y Credenciales

- **Firebase Auth:** Configurado con el proyecto `ecoredmicroservicios-9250d`. Permite autenticar mediante correo y Google para acceder a la ruta protegida `/dashboard`.
- **MongoDB Atlas:** Conecta directamente a la base de datos `nexcloud_db` mediante la cadena configurada en los archivos `.env`.

---

## 📋 Proceso y Novedades Implementadas
1. **Frontend Desacoplado:** El frontend ya no tiene lógica estática ni dependencias directas a base de datos; delega todo al API Gateway mediante Axios.
2. **Formulario de Contacto Funcional:** Al enviar el formulario de contacto de la landing page, el mensaje viaja por el Gateway y es almacenado en MongoDB Atlas con timestamp y estado (`nuevo`).
3. **Panel Administrativo Protegido:** Se agregó la ruta `/dashboard` donde, tras iniciar sesión con Firebase, se listan todos los contactos recibidos desde MongoDB en tiempo real.
