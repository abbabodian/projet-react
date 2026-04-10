import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ArticleCard({ article, onDelete }) {
  const { user } = useAuth();
  const isOwner = user && user.id === article.user_id;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {article.author_name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">{article.author_name}</p>
              <p className="text-gray-400 text-xs">@{article.author_username}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              article.is_public
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {article.is_public ? '🌍 Public' : '🔒 Privé'}
            </span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
          {article.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {article.content.length > 200
            ? article.content.substring(0, 200) + '...'
            : article.content}
        </p>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 flex items-center justify-between">
        <span className="text-xs text-gray-400">
          📅 {new Date(article.created_at).toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </span>

        {isOwner && (
          <div className="flex space-x-2">
            <Link
              to={`/edit-article/${article.id}`}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors"
            >
              ✏️ Modifier
            </Link>
            <button
              onClick={() => onDelete && onDelete(article.id)}
              className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
            >
              🗑️ Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}