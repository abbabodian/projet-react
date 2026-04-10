import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';

export default function SidebarLeft() {
  const { user } = useAuth();

  const menuItems = [
    {
      icon: <Avatar name={user?.full_name} size="sm" variant="mint" />,
      label: user?.full_name || 'Mon Profil',
      link: '/feed',
      isAvatar: true
    },
    {
      icon: '👥',
      label: 'Amis',
      link: '/friends',
      bgColor: 'bg-[#5b7fa6]/10'
    },
    {
      icon: '📝',
      label: 'Mes Articles',
      link: '/my-articles',
      bgColor: 'bg-[#2eb89a]/10'
    },
    {
      icon: '✍️',
      label: 'Écrire un article',
      link: '/create-article',
      bgColor: 'bg-[#ef4444]/10'
    },
    {
      icon: '🔍',
      label: 'Trouver des amis',
      link: '/search',
      bgColor: 'bg-[#4a9a8a]/10'
    },
  ];

  const shortcuts = [
    { name: 'Technologie', icon: '💻', color: 'bg-[#5b7fa6]/10' },
    { name: 'Voyages', icon: '✈️', color: 'bg-[#2eb89a]/10' },
    { name: 'Cuisine', icon: '🍳', color: 'bg-orange-50' },
    { name: 'Sport', icon: '⚽', color: 'bg-[#ef4444]/10' },
  ];

  return (
    <div className="space-y-2 pb-8">
      {/* Menu principal */}
      <div className="space-y-1">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            className="flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-[#2eb89a]/5 transition-all group"
          >
            {item.isAvatar ? (
              item.icon
            ) : (
              <div className={`w-9 h-9 ${item.bgColor} rounded-xl flex items-center justify-center text-lg group-hover:scale-105 transition-transform`}>
                {item.icon}
              </div>
            )}
            <span className="font-medium text-gray-700 text-sm group-hover:text-[#2eb89a] transition-colors">
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      <hr className="my-4 border-gray-200" />

      {/* Raccourcis */}
      <div>
        <div className="flex items-center justify-between px-3 py-2">
          <h3 className="text-gray-500 font-semibold text-xs uppercase tracking-wider">
            Vos raccourcis
          </h3>
        </div>

        <div className="space-y-1">
          {shortcuts.map((shortcut, index) => (
            <button
              key={index}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-[#2eb89a]/5 transition-all text-left group"
            >
              <div className={`w-9 h-9 ${shortcut.color} rounded-xl flex items-center justify-center text-lg group-hover:scale-105 transition-transform`}>
                {shortcut.icon}
              </div>
              <span className="font-medium text-gray-700 text-sm">{shortcut.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 px-3">
        <p className="text-xs text-gray-400">
          © 2026 Abba Bodian · Blog Personnel
        </p>
      </div>
    </div>
  );
}