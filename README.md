# Microfrontend Demo

A modern microfrontend architecture implementation using React, TypeScript, Vite, and Module Federation. This project demonstrates how to build a scalable, maintainable microfrontend application with independent deployment capabilities.

## 🏗️ Architecture

This project follows a microfrontend architecture pattern where multiple independent applications work together as a unified system:

- **Host Application**: Main application that orchestrates and consumes remote microfrontends
- **Remote Applications**: Independent microfrontends that expose components to the host
- **Backend API**: Express.js server providing authentication and API services

## 📦 Project Structure

```
micro/
├── host/          # Main host application
├── nvr/           # NVR Video microfrontend
├── remote/        # Remote microfrontend (CmmBoard)
└── backend/       # Express.js backend API
```

## 🚀 Features

- **Module Federation**: Uses `@originjs/vite-plugin-federation` for seamless microfrontend integration
- **React 19**: Latest React with TypeScript support
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Modern utility-first CSS framework
- **React Router**: Client-side routing for navigation
- **Independent Deployment**: Each microfrontend can be deployed independently
- **Shared Dependencies**: Optimized shared React and React-DOM across applications

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**

## 📋 Installation

1. Clone the repository:
```bash
git clone https://github.com/shivamskr151/microfrontend_demo.git
cd microfrontend_demo
```

2. Install dependencies for all applications:

```bash
# Install backend dependencies
cd backend
npm install
cd ..

# Install host dependencies
cd host
npm install
cd ..

# Install remote dependencies
cd remote
npm install
cd ..

# Install nvr dependencies
cd nvr
npm install
cd ..
```

## 🏃 Running the Application

### Development Mode

You need to run all applications simultaneously. Open separate terminal windows for each:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Backend runs on `http://localhost:3000`

**Terminal 2 - Remote Microfrontend:**
```bash
cd remote
npm run dev
```
Remote runs on `http://localhost:5001`

**Terminal 3 - NVR Microfrontend:**
```bash
cd nvr
npm run dev
```
NVR runs on `http://localhost:5002`

**Terminal 4 - Host Application:**
```bash
cd host
npm run dev
```
Host runs on `http://localhost:5173` (default Vite port)

### Production Build

Build all applications:

```bash
# Build backend (no build step needed, uses nodemon)
cd backend
npm start

# Build and preview remote
cd remote
npm run build
npm run preview

# Build and preview nvr
cd nvr
npm run build
npm run preview

# Build host
cd host
npm run build
npm run preview
```

## 🔐 Authentication

The backend provides a simple authentication API:

- **Endpoint**: `POST /api/login`
- **Credentials**: 
  - Username: `admin`
  - Password: `admin`
- **Response**: Returns a token for authentication

## 📁 Applications Details

### Host Application
- Main application that consumes remote microfrontends
- Features: Home, Register, Client Dashboard, CMM Board, NVR Video
- Uses React Router for navigation
- Integrates components from `remote_app` and `nvr_app`

### Remote Microfrontend
- Exposes `CmmBoard` component
- Runs on port `5001`
- Independent deployment capability

### NVR Microfrontend
- Exposes `NvrVideo` component
- Runs on port `5002`
- Independent deployment capability

### Backend
- Express.js server
- CORS enabled
- Login API endpoint
- Runs on port `3000`

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.1.1
- **Language**: TypeScript
- **Build Tool**: Vite 7.1.7
- **Module Federation**: @originjs/vite-plugin-federation 1.4.1
- **Styling**: Tailwind CSS 4.1.16
- **Routing**: React Router DOM 7.9.5
- **Backend**: Express.js 5.1.0
- **Development**: ESLint, TypeScript ESLint

## 📝 Available Scripts

Each application has the following scripts:

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## 🚢 Deployment

Each microfrontend can be deployed independently:

1. Build each application using `npm run build`
2. Deploy the `dist` folder to your hosting provider
3. Update the remote URLs in `host/vite.config.ts` to point to your production URLs
4. Deploy the host application

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Shivam Kumar**

- GitHub: [@shivamskr151](https://github.com/shivamskr151)

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Module Federation powered by [@originjs/vite-plugin-federation](https://github.com/originjs/vite-plugin-federation)
- UI styling with [Tailwind CSS](https://tailwindcss.com/)

