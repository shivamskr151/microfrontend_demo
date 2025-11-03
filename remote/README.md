# Remote Microfrontend

An independent microfrontend application that exposes the `CmmBoard` component through Module Federation.

## 🎯 Overview

The remote microfrontend is a standalone application that provides communication board functionality. It can be developed, tested, and deployed independently from the host application.

## 🚀 Features

- **Module Federation**: Exposes `CmmBoard` component
- **Independent Development**: Can run standalone during development
- **Shared Dependencies**: Optimized sharing of React and React-DOM
- **Modern UI**: Built with Tailwind CSS

## 📦 Exposed Components

- `CmmBoard`: Communication board component

Located in `src/components/CmmBoard.tsx`

## 🔧 Configuration

Module Federation configuration in `vite.config.ts`:

```typescript
federation({
  name: "remote_app",
  filename: "remoteEntry.js",
  exposes: {
    "./CmmBoard": "./src/components/CmmBoard",
  },
  shared: ["react", "react-dom"],
})
```

## 🏃 Running

### Development
```bash
npm run dev
```
Runs on default Vite port (typically `5173`)

### Production Build
```bash
npm run build
```

### Preview (Production)
```bash
npm run preview
```
Runs on `http://localhost:5001`

## 🔗 Integration

The host application consumes this microfrontend by importing:

```typescript
import CmmBoard from 'remote_app/CmmBoard';
```

## 🛠️ Dependencies

- React 19.1.1
- React DOM 19.1.1
- Tailwind CSS 4.1.16
- @originjs/vite-plugin-federation 1.4.1

## 📝 Notes

- This application must be built and running (or deployed) for the host application to consume it
- In development, use `npm run dev` and ensure the host points to the correct URL
- In production, build the application and update the host's remote URL configuration
