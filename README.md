# 🚀 Dashboard Users

A professional Angular application built with a scalable modular architecture for management-focused workflows.  
The project combines API-driven data, reusable components, and a modern responsive interface powered by Tailwind CSS and Font Awesome.

## 🧭 Project Description

Dashboard Users is designed as a production-ready frontend foundation for admin dashboards and operations tools. It emphasizes clean architecture (`core`, `shared`, `features`), maintainable code, and extensibility for modules such as user management, meeting scheduling, and contact requests.

## ✨ Features

- ✅ Modular Angular architecture with clear separation of concerns
- ✅ User management workflows (list, details, create)
- ✅ API integration with service and interceptor layers
- ✅ Responsive modern UI with Tailwind CSS utilities
- ✅ Rich iconography with Font Awesome
- ✅ Reusable shared components and typed models
- ✅ Extensible structure for meeting scheduling and contact request modules
- ✅ SSR-ready setup for better performance and scalability

## 🛠️ Tech Stack

- Angular (latest)
- TypeScript
- RxJS
- Tailwind CSS
- Font Awesome
- SCSS
- Node.js + npm

## 🧱 Project Structure

```text
src/
  app/
    core/          # Global providers, interceptors, guards, base services
    shared/        # Shared UI components, utilities, and models
    features/      # Feature modules/domains (users, meetings, requests, ...)
    layout/        # Application shell (sidebar, topbar, main layout)
  assets/
    environment/   # Environment-specific configuration files
```

### Folder Responsibilities

- `core`: App-wide singleton logic and cross-cutting concerns
- `shared`: Reusable building blocks used by multiple features
- `features`: Business capabilities grouped by domain
- `layout`: Structural UI wrappers and navigation components

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/M0hatem2/dashboard-users
cd dashbord_users
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm start
```

Open in browser:

```text
http://localhost:4200
```

## 🏗️ Build Instructions

Create a production build:

```bash
npm run build
```

Optional (SSR run after build):

```bash
npm run serve:ssr:dashbord_users
```
 

## 🔮 Future Improvements

- Role-based access control (RBAC)
- Advanced filtering, sorting, and server-side pagination
- Real-time updates and notifications
- Audit logs and activity timeline
- Unit + E2E testing coverage expansion
- CI/CD automation and quality gates

## 👨‍💻 Author

- **Mohamed Hatem Ahmed**
- GitHub: [M0hatem2](https://github.com/M0hatem2)
 