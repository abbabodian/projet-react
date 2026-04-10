// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// useState  : Hook React pour gérer l'état des posts et du chargement
// useEffect : Hook React pour charger les données au montage du composant
import { useState, useEffect } from 'react';

// getDashboard : Fonction API qui récupère le fil d'actualité
// (articles de l'utilisateur + articles publics de ses amis)
import { getDashboard } from '../services/api';

// CreatePost : Composant permettant de créer une nouvelle publication
import CreatePost from '../components/feed/CreatePost';

// PostCard : Composant qui affiche une carte de publication
import PostCard from '../components/feed/PostCard';

// MainLayout : Layout principal avec Navbar + Sidebar Gauche + Contenu Central + Sidebar Droite
import MainLayout from '../components/layout/MainLayout';

// Avatar : Composant réutilisable pour afficher l'avatar (utilisé dans les stories)
import Avatar from '../components/common/Avatar';


// ============================================================
// COMPOSANT FEED (Fil d'actualité)
// ============================================================
// Cette page est la page principale après connexion.
// Elle représente le "fil d'actualité" style réseau social.
//
// Fonctionnalités :
//   - Chargement des publications via getDashboard()
//   - Section Stories (défilement horizontal)
//   - Zone de création de publication (CreatePost)
//   - Affichage des publications avec PostCard
//   - Gestion du chargement et de l'état vide
// ============================================================

export default function Feed() {

  // ---- ÉTATS LOCAUX ----

  // posts : tableau contenant toutes les publications à afficher
  const [posts, setPosts] = useState([]);

  // loading : indique si les données sont en cours de chargement
  const [loading, setLoading] = useState(true);


  // ============================================================
  // FONCTION DE RÉCUPÉRATION DES PUBLICATIONS
  // ============================================================

  const fetchPosts = async () => {
    try {
      // Appel API : GET /api/articles/dashboard
      // Le backend renvoie les articles de l'utilisateur + ceux de ses amis
      const res = await getDashboard();
      
      // Mise à jour de l'état avec les articles reçus
      setPosts(res.data.articles);
    } catch (err) {
      console.error('Erreur lors du chargement du fil d\'actualité :', err);
    } finally {
      // Toujours exécuté : on arrête l'état de chargement
      setLoading(false);
    }
  };


  // ============================================================
  // EFFET AU CHARGEMENT DU COMPOSANT
  // ============================================================
  // S'exécute une seule fois au montage du composant (tableau de dépendances vide)

  useEffect(() => {
    fetchPosts();
  }, []);


  // ============================================================
  // CALLBACKS POUR LES ACTIONS SUR LES PUBLICATIONS
  // ============================================================

  // Appelée par CreatePost après la création réussie d'une publication
  // Permet de rafraîchir la liste sans recharger toute la page
  const handlePostCreated = () => fetchPosts();

  // Appelée par PostCard quand un article est supprimé
  // Met à jour la liste en supprimant l'article localement
  const handleDeletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };


  // ============================================================
  // RENDU CONDITIONNEL : ÉTAT DE CHARGEMENT
  // ============================================================
  // Affiché pendant que l'API charge les données

  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-[60vh]">
          {/* Loader animé avec les couleurs de la charte (bleu menthe) */}
          <div className="animate-pulse flex flex-col items-center space-y-4">
            <div className="w-12 h-12 bg-[#2eb89a]/20 rounded-full"></div>
            <div className="text-[#2eb89a] font-medium">Chargement...</div>
          </div>
        </div>
      </MainLayout>
    );
  }


  // ============================================================
  // RENDU PRINCIPAL : FIL D'ACTUALITÉ
  // ============================================================

  return (
    <MainLayout>
      
      {/* ============================================================ */}
      {/* SECTION STORIES (défilement horizontal)                     */}
      {/* ============================================================ */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          
          {['Créer', 'Alice', 'Bob', 'Charlie', 'Diana', 'Emma'].map((name, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center space-y-1 min-w-[75px] cursor-pointer group"
            >
              {/* Cercle avec dégradé de la charte graphique */}
              <div className={`w-14 h-14 rounded-full p-[2px] ${
                i === 0 
                  ? 'bg-gray-200' 
                  : 'bg-gradient-to-br from-[#5b7fa6] via-[#4a9a8a] to-[#2eb89a]'
              }`}>
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                  {i === 0 ? (
                    // Icône "+" pour "Créer une story"
                    <svg className="w-6 h-6 text-[#2eb89a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  ) : (
                    // Initiale du prénom pour les stories simulées
                    <span className="font-bold text-gray-700 text-sm">{name.charAt(0)}</span>
                  )}
                </div>
              </div>
              <span className="text-xs text-gray-600 text-center font-medium">
                {i === 0 ? 'Créer' : name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* ZONE DE CRÉATION DE PUBLICATION                              */}
      {/* ============================================================ */}
      <CreatePost onPostCreated={handlePostCreated} />

      {/* ============================================================ */}
      {/* LISTE DES PUBLICATIONS                                       */}
      {/* ============================================================ */}
      {posts.length === 0 ? (
        // Message affiché quand il n'y a aucune publication
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <p className="text-6xl mb-4">📭</p>
          <p className="text-gray-500 text-lg font-medium">Aucune publication</p>
          <p className="text-gray-400 text-sm mt-1">
            Créez votre première publication ou ajoutez des amis !
          </p>
        </div>
      ) : (
        // Affichage des publications sous forme de cartes
        posts.map((post) => (
          <PostCard 
            key={post.id} 
            article={post} 
            onDelete={handleDeletePost} 
          />
        ))
      )}

    </MainLayout>
  );
}