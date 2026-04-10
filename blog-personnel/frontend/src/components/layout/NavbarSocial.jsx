import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import SearchBar from '../common/SearchBar';
import Logo from '../common/Logo';
import Avatar from '../common/Avatar';

export default function NavbarSocial() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 border-b-2"
         style={{ borderColor: '#2eb89a' }}>
      <div className="max-w-[1920px] mx-auto px-4 h-14 flex items-center justify-between">

        {/* Logo + Recherche */}
        <div className="flex items-center space-x-3 flex-1">
          <Link to="/feed">
            <Logo size="sm" showText={true} />
          </Link>

          <div className="hidden md:block ml-4">
            <SearchBar />
          </div>
        </div>

        {/* Navigation centrale */}
        <div className="hidden md:flex items-center space-x-1">
          <Link
            to="/feed"
            className="px-8 py-2 rounded-lg transition-all relative group hover:bg-[#2eb89a]/10"
          >
            <svg className="w-6 h-6 text-gray-500 group-hover:text-[#2eb89a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[3px] bg-[#2eb89a] transition-all rounded-t"></div>
          </Link>

          <Link
            to="/friends"
            className="px-8 py-2 rounded-lg transition-all relative group hover:bg-[#2eb89a]/10"
          >
            <svg className="w-6 h-6 text-gray-500 group-hover:text-[#2eb89a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[3px] bg-[#2eb89a] transition-all rounded-t"></div>
          </Link>

          <Link
            to="/my-articles"
            className="px-8 py-2 rounded-lg transition-all relative group hover:bg-[#2eb89a]/10"
          >
            <svg className="w-6 h-6 text-gray-500 group-hover:text-[#2eb89a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[3px] bg-[#2eb89a] transition-all rounded-t"></div>
          </Link>

          <Link
            to="/search"
            className="px-8 py-2 rounded-lg transition-all relative group hover:bg-[#2eb89a]/10"
          >
            <svg className="w-6 h-6 text-gray-500 group-hover:text-[#2eb89a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[3px] bg-[#2eb89a] transition-all rounded-t"></div>
          </Link>
        </div>

        {/* Menu utilisateur */}
        <div className="flex items-center space-x-3">
          {/* Notification */}
          <button className="hidden md:block p-2 hover:bg-[#2eb89a]/10 rounded-full relative transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#ef4444] rounded-full border-2 border-white"></span>
          </button>

          {/* Avatar + Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center space-x-2 p-1 hover:bg-[#2eb89a]/10 rounded-full transition-colors"
            >
              <Avatar name={user.full_name} size="sm" variant="mint" />
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showDropdown && (
              <>
                {/* Fond transparent pour fermer */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                  {/* Profil */}
                  <div className="px-4 py-3 flex items-center space-x-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <Avatar name={user.full_name} size="lg" variant="mixed" />
                    <div>
                      <p className="font-bold text-gray-800">{user.full_name}</p>
                      <p className="text-xs text-gray-500">@{user.username}</p>
                    </div>
                  </div>

                  <hr className="my-2" />

                  <Link
                    to="/my-articles"
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-[#2eb89a]/5 transition-colors"
                  >
                    <div className="w-9 h-9 bg-[#2eb89a]/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#2eb89a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-700">Mes articles</span>
                  </Link>

                  <Link
                    to="/friends"
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-[#2eb89a]/5 transition-colors"
                  >
                    <div className="w-9 h-9 bg-[#5b7fa6]/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#5b7fa6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-700">Mes amis</span>
                  </Link>

                  <Link
                    to="/create-article"
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-[#2eb89a]/5 transition-colors"
                  >
                    <div className="w-9 h-9 bg-[#ef4444]/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#ef4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-700">Écrire un article</span>
                  </Link>

                  <hr className="my-2" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#ef4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                    </div>
                    <span className="font-medium text-[#ef4444]">Déconnexion</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}