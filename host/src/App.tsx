import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Register from './pages/Register';
import ClientDashboard from './pages/ClientDashboard';
import CmmBoard from 'remote_app/CmmBoard';
import NvrVideo from 'nvr_app/NvrVideo';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={ <PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/client-dashboard"
            element={
              <PrivateRoute>
                <ClientDashboard />
              </PrivateRoute>
            }
          />
          <Route path="/cmm-board" element={<PrivateRoute><CmmBoard /></PrivateRoute>} />
          <Route path="/nvr-video" element={<PrivateRoute><NvrVideo /></PrivateRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;