import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/Home';
import { Neighborhoods } from './pages/Neighborhoods';
import { NeighborhoodDetail } from './pages/NeighborhoodDetail';
import { RoomDetail } from './pages/RoomDetail';
import { Search } from './pages/Search';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Villes } from './pages/Villes'; // AJOUTE CET IMPORT

// Dans tes routes, ajoute :

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quartiers" element={<Neighborhoods />} />
            <Route path="/quartier/:id" element={<NeighborhoodDetail />} />
            <Route path="/chambre/:id" element={<RoomDetail />} />
            <Route path="/recherche" element={<Search />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/villes" element={<Villes />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;