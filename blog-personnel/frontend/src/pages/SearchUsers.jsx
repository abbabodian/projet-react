// ============================================================
// PAGE DE RECHERCHE D'UTILISATEURS
// ============================================================
// Cette page permet à l'utilisateur de chercher d'autres membres
// et de leur envoyer une demande d'ami.

import { useState } from 'react';
import { searchUsers, sendFriendRequest } from '../services/api';

export default function SearchUsers() {

  // ====================== ÉTATS ======================
  const [query, setQuery] = useState('');        // Texte saisi dans la barre de recherche
  const [users, setUsers] = useState([]);        // Résultats de la recherche
  const [message, setMessage] = useState('');    // Message de succès
  const [error, setError] = useState('');        // Message d'erreur


  // ====================== RECHERCHE ======================
  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const res = await searchUsers(query);   // Appel API : GET /api/friends/search
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };


  // ====================== AJOUTER UN AMI ======================
  const handleAddFriend = async (userId) => {
    setMessage('');
    setError('');

    try {
      const res = await sendFriendRequest(userId);   // Appel API : POST /api/friends/request/{id}
      setMessage(res.data.message);                  // Affiche le message retourné par le backend
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'envoi");
    }
  };


  return (
    <div className="max-w-4xl mx-auto px-4 py-8">

      {/* En-tête de la page */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">🔍 Rechercher des Utilisateurs</h1>
      <p className="text-gray-500 mb-8">Trouvez des personnes et ajoutez-les comme amis</p>

      {/* Barre de recherche */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Entrez un nom d'utilisateur..."
          className="flex-1 px-5 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-800"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
        >
          Rechercher
        </button>
      </form>

      {/* Messages de succès et d'erreur */}
      {message && (
        <div className="bg-green-50 text-green-600 p-4 rounded-xl mb-4 text-sm">
          ✅ {message}
        </div>
      )}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-4 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Résultats de la recherche */}
      <div className="grid gap-4">
        {users.map((u) => (
          <div
            key={u.id}
            className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {u.full_name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{u.full_name}</p>
                <p className="text-gray-400 text-sm">@{u.username}</p>
              </div>
            </div>

            <button
              onClick={() => handleAddFriend(u.id)}
              className="px-6 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-200 transition-colors"
            >
              ➕ Ajouter
            </button>
          </div>
        ))}

        {/* Message si aucun résultat après une recherche */}
        {users.length === 0 && query && (
          <div className="text-center py-16">
            <p className="text-5xl mb-3">🔍</p>
            <p className="text-gray-400">Aucun résultat trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}