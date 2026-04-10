import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/common/Logo';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await login({ username, password });
      loginUser(res.data.access_token, res.data.user);
      navigate('/feed');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur de connexion');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-12">
        {/* Côté gauche - Logo */}
        <div className="flex-1 text-center md:text-left">
          <Logo size="xl" />
          <p className="text-gray-600 text-lg mt-4 max-w-md">
            Connectez-vous avec vos amis et partagez vos idées avec le monde entier.
          </p>
        </div>

        {/* Formulaire */}
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {error && (
              <div className="bg-[#ef4444]/10 text-[#ef4444] p-4 rounded-xl mb-4 text-sm font-medium">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2eb89a] focus:border-transparent outline-none transition-all text-gray-800"
                placeholder="Nom d'utilisateur"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2eb89a] focus:border-transparent outline-none transition-all text-gray-800"
                placeholder="Mot de passe"
              />

              <button
                type="submit"
                className="w-full bg-[#2eb89a] hover:bg-[#279e85] text-white py-3.5 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-[#2eb89a]/30"
              >
                Se connecter
              </button>
            </form>

            <div className="text-center mt-4">
              <button className="text-[#2eb89a] text-sm font-medium hover:underline">
                Mot de passe oublié ?
              </button>
            </div>

            <hr className="my-6" />

            <Link
              to="/register"
              className="block w-full text-center bg-[#ef4444] hover:bg-[#dc2626] text-white py-3.5 rounded-xl font-bold transition-colors shadow-lg shadow-[#ef4444]/30"
            >
              Créer un nouveau compte
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}