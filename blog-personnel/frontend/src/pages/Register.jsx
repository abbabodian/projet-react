// ============================================================
// PAGE D'INSCRIPTION
// ============================================================
// Cette page permet à un nouvel utilisateur de créer un compte.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';
import Logo from '../components/common/Logo';

export default function Register() {

  // ====================== ÉTATS ======================
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');      // Message d'erreur
  const [success, setSuccess] = useState('');  // Message de succès
  const navigate = useNavigate();              // Pour rediriger après inscription


  // ====================== SOUMISSION DU FORMULAIRE ======================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');                    // Réinitialise les erreurs

    try {
      // Appel API pour créer le compte
      await register({ 
        full_name: fullName, 
        username, 
        password 
      });
      
      setSuccess('Inscription réussie ! Redirection...');
      
      // Redirection vers la page de connexion après 1.5s
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'inscription");
    }
  };


  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Logo et titre */}
        <div className="text-center mb-8">
          <Logo size="lg" />
          <p className="text-gray-500 mt-3">Créez votre compte et rejoignez la communauté</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">

          {/* Messages d'erreur et de succès */}
          {error && (
            <div className="bg-[#ef4444]/10 text-[#ef4444] p-4 rounded-xl mb-4 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div className="bg-[#2eb89a]/10 text-[#2eb89a] p-4 rounded-xl mb-4 text-sm font-medium">
              ✅ {success}
            </div>
          )}

          {/* Formulaire d'inscription */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#2eb89a] focus:border-transparent outline-none transition-all text-gray-800"
              placeholder="Nom complet"
            />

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
              S'inscrire
            </button>
          </form>

          <hr className="my-6" />

          {/* Lien vers la page de connexion */}
          <Link
            to="/login"
            className="block text-center text-[#2eb89a] font-semibold hover:underline"
          >
            Vous avez déjà un compte ? Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
}