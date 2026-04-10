// ============================================================
// PAGE DE GESTION DES AMIS
// ============================================================
// Cette page permet à l'utilisateur de :
//   - Voir sa liste d'amis
//   - Voir et gérer les demandes d'amis reçues
//   - Accepter, refuser, supprimer ou bloquer des amis
// ============================================================

import { useState, useEffect } from 'react';
import {
  getFriends,
  getFriendRequests,
  acceptRequest,
  rejectRequest,
  removeFriend,
  blockUser,
} from '../services/api';
import FriendCard from '../components/FriendCard';

export default function Friends() {

  // ====================== ÉTATS ======================
  const [friends, setFriends] = useState([]);      // Liste des amis acceptés
  const [requests, setRequests] = useState([]);    // Demandes d'amis en attente
  const [loading, setLoading] = useState(true);    // État de chargement
  const [tab, setTab] = useState('friends');       // Onglet actif : 'friends' ou 'requests'


  // ====================== CHARGEMENT DES DONNÉES ======================
  // Récupère à la fois la liste des amis et les demandes en attente
  const fetchData = async () => {
    try {
      // Promise.all permet de faire les 2 requêtes en parallèle (plus rapide)
      const [friendsRes, requestsRes] = await Promise.all([
        getFriends(),           // Récupère les amis confirmés
        getFriendRequests(),    // Récupère les demandes en attente
      ]);

      setFriends(friendsRes.data.friends);
      setRequests(requestsRes.data.requests);
    } catch (err) {
      console.error('Erreur lors du chargement des amis :', err);
    } finally {
      setLoading(false);
    }
  };


  // Chargement initial des données au montage du composant
  useEffect(() => {
    fetchData();
  }, []);


  // ====================== GESTION DES ACTIONS ======================

  // Accepter une demande d'ami
  const handleAccept = async (friendshipId) => {
    try {
      await acceptRequest(friendshipId);
      fetchData();                    // Rafraîchir les listes
    } catch (err) {
      console.error(err);
    }
  };

  // Refuser une demande d'ami
  const handleReject = async (friendshipId) => {
    try {
      await rejectRequest(friendshipId);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // Supprimer un ami de la liste
  const handleRemove = async (friendshipId) => {
    if (window.confirm('Supprimer cet ami ?')) {
      try {
        await removeFriend(friendshipId);
        // Mise à jour locale sans recharger toute la liste
        setFriends(friends.filter((f) => f.friendship_id !== friendshipId));
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Bloquer un utilisateur
  const handleBlock = async (userId) => {
    if (window.confirm('Bloquer cet utilisateur ?')) {
      try {
        await blockUser(userId);
        fetchData();   // On recharge tout car le statut change
      } catch (err) {
        console.error(err);
      }
    }
  };


  // ====================== RENDU ======================

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-gray-400 text-lg">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">👥 Gestion des Amis</h1>

      {/* ==================== ONGLETS ==================== */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-2xl mb-8">
        <button
          onClick={() => setTab('friends')}
          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
            tab === 'friends'
              ? 'bg-white text-indigo-600 shadow-md'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Mes Amis ({friends.length})
        </button>
        <button
          onClick={() => setTab('requests')}
          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
            tab === 'requests'
              ? 'bg-white text-indigo-600 shadow-md'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Demandes reçues ({requests.length})
        </button>
      </div>

      {/* ==================== LISTE DES AMIS ==================== */}
      {tab === 'friends' && (
        <div className="grid gap-4">
          {friends.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-5xl mb-3">🤝</p>
              <p className="text-gray-400">Vous n'avez pas encore d'amis</p>
            </div>
          ) : (
            friends.map((f) => (
              <FriendCard
                key={f.friendship_id}
                friend={f.friend}
                friendshipId={f.friendship_id}
                onRemove={handleRemove}
                onBlock={handleBlock}
              />
            ))
          )}
        </div>
      )}

      {/* ==================== DEMANDES REÇUES ==================== */}
      {tab === 'requests' && (
        <div className="grid gap-4">
          {requests.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-5xl mb-3">📬</p>
              <p className="text-gray-400">Aucune demande en attente</p>
            </div>
          ) : (
            requests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border border-gray-100"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {req.sender.full_name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {req.sender.full_name}
                    </p>
                    <p className="text-gray-400 text-sm">
                      @{req.sender.username}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleAccept(req.id)}
                    className="px-5 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
                  >
                    ✅ Accepter
                  </button>
                  <button
                    onClick={() => handleReject(req.id)}
                    className="px-5 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                  >
                    ❌ Refuser
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}