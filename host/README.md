# Host Application

The main host application that orchestrates and consumes remote microfrontends using Module Federation.

## 🎯 Overview

The host application serves as the container for the entire microfrontend system. It integrates components from:
- `remote_app`: CmmBoard component
- `nvr_app`: NvrVideo component

## 🚀 Features

- **Module Federation Integration**: Dynamically loads remote microfrontends
- **React Router**: Multi-page application with protected routes
- **Authentication**: Private routes with authentication guard
- **Dashboard**: Client dashboard with data visualization
- **Responsive UI**: Built with Tailwind CSS

## 📦 Components

- `Navbar`: Navigation component
- `PrivateRoute`: Route protection wrapper
- `Home`: Home page component
- `Register`: User registration page
- `ClientDashboard`: Main dashboard with charts and analytics

## 🔧 Configuration

The `vite.config.ts` defines Module Federation remotes:

```typescript
remotes: {
  remote_app: "http://localhost:5001/assets/remoteEntry.js",
  nvr_app: "http://localhost:5002/assets/remoteEntry.js",
}
```

## 🏃 Running

### Development
```bash
npm run dev
```
Runs on `http://localhost:5173`

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## 📋 Prerequisites

Ensure the following are running before starting the host:
- Backend API on `http://localhost:3000`
- Remote microfrontend on `http://localhost:5001`
- NVR microfrontend on `http://localhost:5002`

## 🛠️ Dependencies

- React 19.1.1
- React Router DOM 7.9.5
- Tailwind CSS 4.1.16
- Recharts 3.3.0 (for data visualization)
- @originjs/vite-plugin-federation 1.4.1

## 🔗 Routes

- `/` - Home (Protected)
- `/register` - Registration (Public)
- `/client-dashboard` - Dashboard (Protected)
- `/cmm-board` - CMM Board from remote (Protected)
- `/nvr-video` - NVR Video from nvr (Protected)
