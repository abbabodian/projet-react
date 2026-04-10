export default function FriendCard({ friend, friendshipId, onRemove, onBlock }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {friend.full_name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-gray-800">{friend.full_name}</p>
          <p className="text-gray-400 text-sm">@{friend.username}</p>
        </div>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => onBlock && onBlock(friend.id)}
          className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium hover:bg-orange-200 transition-colors"
        >
          🚫 Bloquer
        </button>
        <button
          onClick={() => onRemove && onRemove(friendshipId)}
          className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
        >
          ❌ Supprimer
        </button>
      </div>
    </div>
  );
}