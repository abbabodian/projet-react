import { useState, useEffect } from 'react';
import { getAllUsers, addFriendDirect, getFriends } from '../../services/api';
import Avatar from '../common/Avatar';

export default function SidebarRight() {
  const [suggestions, setSuggestions] = useState([]);
  const [friends, setFriends] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, friendsRes] = await Promise.all([
        getAllUsers(),
        getFriends()
      ]);
      const nonFriends = usersRes.data.users.filter(u => !u.friendship_status);
      setSuggestions(nonFriends.slice(0, 5));
      setFriends(friendsRes.data.friends.slice(0, 6));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdd = async (userId) => {
    try {
      await addFriendDirect(userId);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const avatarVariants = ['mint', 'blue', 'mixed', 'red', 'purple'];

  return (
    <div className="space-y-4 pb-8">
      {/* Suggestions d'amis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800 text-sm">Suggestions d'amis</h3>
          <button className="text-[#2eb89a] text-xs font-semibold hover:underline">
            Voir tout
          </button>
        </div>

        <div className="space-y-3">
          {suggestions.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">Aucune suggestion</p>
          ) : (
            suggestions.map((u, i) => (
              <div key={u.id} className="flex items-center justify-between group">
                <div className="flex items-center space-x-3">
                  <Avatar
                    name={u.full_name}
                    size="md"
                    variant={avatarVariants[i % avatarVariants.length]}
                  />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{u.full_name}</p>
                    <p className="text-xs text-gray-400">@{u.username}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleAdd(u.id)}
                  className="px-3 py-1.5 bg-[#2eb89a] hover:bg-[#279e85] text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
                >
                  + Ajouter
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Contacts / Amis en ligne */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800 text-sm">Contacts</h3>
          <div className="flex space-x-2">
            <button className="p-1 hover:bg-gray-100 rounded-full">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          {friends.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">Aucun contact</p>
          ) : (
            friends.map((f, i) => (
              <div
                key={f.friendship_id}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-[#2eb89a]/5 cursor-pointer transition-colors"
              >
                <div className="relative">
                  <Avatar
                    name={f.friend.full_name}
                    size="sm"
                    variant={avatarVariants[i % avatarVariants.length]}
                  />
                  {/* Point "en ligne" aléatoire */}
                  {i % 2 === 0 && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#2eb89a] border-2 border-white rounded-full"></span>
                  )}
                </div>
                <span className="font-medium text-gray-700 text-sm">{f.friend.full_name}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-2">
        <p className="text-xs text-gray-400 leading-relaxed">
          Confidentialité · Conditions · Publicité · Cookies ·
          <br />
          © 2026 Abba Bodian Blog
        </p>
      </div>
    </div>
  );
}