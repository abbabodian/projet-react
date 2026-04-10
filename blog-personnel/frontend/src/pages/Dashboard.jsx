// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// useState  : Hook React pour gérer l'état des articles et du chargement
// useEffect : Hook React pour exécuter du code au chargement du composant
import { useState, useEffect } from 'react';

// getDashboard : Fonction API qui récupère les articles du fil d'actualité
//                (articles de l'utilisateur + articles publics de ses amis)
import { getDashboard, deleteArticle } from '../services/api';

// ArticleCard : Composant réutilisable qui affiche une carte d'article
import ArticleCard from '../components/ArticleCard';


// ============================================================
// COMPOSANT DASHBOARD (Fil d'actualité)
// ============================================================
// Cette page est le cœur de l'application : elle affiche le "fil d'actualité"
// similaire à Facebook.
//
// Elle récupère :
//   - Tous les articles de l'utilisateur connecté (publics et privés)
//   - Les articles publics des amis de l'utilisateur
//
// Fonctionnalités :
//   - Chargement des articles au montage
//   - Suppression d'un article avec confirmation
//   - États de chargement et d'erreur vide
// ============================================================

export default function Dashboard() {

  // ---- ÉTATS LOCAUX ----

  // articles : tableau qui contient tous les articles à afficher
  const [articles, setArticles] = useState([]);

  // loading : indique si les données sont en cours de chargement
  // true au début, passe à false une fois les données récupérées
  const [loading, setLoading] = useState(true);


  // ============================================================
  // FONCTION DE RÉCUPÉRATION DES ARTICLES
  // ============================================================
  // Appelle l'API getDashboard() qui renvoie les articles du tableau de bord
  // Met à jour l'état "articles" et désactive l'état de chargement

  const fetchArticles = async () => {
    try {
      // Appel API : GET /api/articles/dashboard
      // Le backend renvoie les articles de l'utilisateur + ceux de ses amis
      const res = await getDashboard();
      
      // Mise à jour de la liste des articles
      setArticles(res.data.articles);
    } catch (err) {
      // En cas d'erreur (ex: token expiré, problème serveur)
      console.error('Erreur lors du chargement des articles :', err);
    } finally {
      // Toujours exécuté, que ce soit un succès ou une erreur
      setLoading(false);
    }
  };


  // ============================================================
  // EFFET AU CHARGEMENT DU COMPOSANT
  // ============================================================
  // useEffect avec un tableau de dépendances vide [] = s'exécute UNE SEULE FOIS
  // au montage du composant (équivalent de componentDidMount)

  useEffect(() => {
    fetchArticles();
  }, []);   // ← Important : tableau vide = exécution unique


  // ============================================================
  // FONCTION DE SUPPRESSION D'ARTICLE
  // ============================================================
  // Appelée par le composant ArticleCard quand l'utilisateur clique sur "Supprimer"

  const handleDelete = async (id) => {
    // Demande une confirmation à l'utilisateur avant suppression
    if (window.confirm('Supprimer cet article ?')) {
      try {
        // Appel API : DELETE /api/articles/{id}
        await deleteArticle(id);

        // Mise à jour de l'interface : on retire l'article de la liste
        // sans avoir à recharger toute la page
        setArticles(articles.filter((a) => a.id !== id));
      } catch (err) {
        console.error('Erreur lors de la suppression :', err);
      }
    }
  };


  // ============================================================
  // RENDU CONDITIONNEL
  // ============================================================

  // État de chargement : affiché pendant que l'API répond
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-gray-400 text-lg">Chargement...</div>
      </div>
    );
  }

  // Rendu principal une fois les données chargées
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">

      {/* En-tête de la page */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📰 Tableau de Bord</h1>
        <p className="text-gray-500 mt-1">
          Vos articles et ceux de vos amis
        </p>
      </div>

      {/* ============================================================ */}
      {/* ÉTAT VIDE : aucun article à afficher                         */}
      {/* ============================================================ */}
      {articles.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">📭</p>
          <p className="text-gray-400 text-lg">Aucun article pour le moment</p>
          <p className="text-gray-400 text-sm mt-1">
            Créez votre premier article ou ajoutez des amis !
          </p>
        </div>
      ) : (

        /* ============================================================ */
        /* LISTE DES ARTICLES                                           */
        /* ============================================================ */
        <div className="grid gap-6">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}           // Clé unique obligatoire pour React
              article={article}          // Données de l'article
              onDelete={handleDelete}    // Fonction de suppression
            />
          ))}
        </div>
      )}
    </div>
  );
}