import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="text-white font-bold text-xl tracking-wide">
            📝 MonBlog
          </Link>

          {/* Links */}
          <div className="flex items-center space-x-1">
            <Link
              to="/dashboard"
              className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all text-sm font-medium"
            >
              Tableau de bord
            </Link>
            <Link
              to="/my-articles"
              className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all text-sm font-medium"
            >
              Mes Articles
            </Link>
            <Link
              to="/create-article"
              className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all text-sm font-medium"
            >
              ✍️ Écrire
            </Link>
            <Link
              to="/friends"
              className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all text-sm font-medium"
            >
              Amis
            </Link>
            <Link
              to="/search"
              className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all text-sm font-medium"
            >
              🔍 Chercher
            </Link>
          </div>

          {/* User info */}
          <div className="flex items-center space-x-4">
            <span className="text-white/90 text-sm">
              👤 {user.full_name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}