// ============================================================
// PAGE "MES ARTICLES"
// ============================================================
// Cette page affiche uniquement les articles créés par l'utilisateur connecté.
// Elle permet également de supprimer ses propres articles.

import { useState, useEffect } from 'react';
import { getMyArticles, deleteArticle } from '../services/api';
import ArticleCard from '../components/ArticleCard';
import { Link } from 'react-router-dom';

export default function MyArticles() {

  // ====================== ÉTATS ======================
  const [articles, setArticles] = useState([]);   // Liste des articles de l'utilisateur
  const [loading, setLoading] = useState(true);   // État de chargement initial


  // ====================== CHARGEMENT DES DONNÉES ======================
  // useEffect s'exécute une seule fois au montage du composant
  useEffect(() => {
    getMyArticles()                    // Appel API : GET /api/articles/mine
      .then((res) => setArticles(res.data.articles))
      .catch(console.error)            // Affichage de l'erreur dans la console
      .finally(() => setLoading(false)); // Arrêt du loader dans tous les cas
  }, []); // Tableau vide = exécution une seule fois


  // ====================== SUPPRESSION D'ARTICLE ======================
  // Fonction appelée par le composant ArticleCard quand l'utilisateur clique sur "Supprimer"
  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cet article ?')) {
      try {
        await deleteArticle(id);                    // Appel API DELETE
        // Mise à jour locale de la liste sans recharger la page
        setArticles(articles.filter((a) => a.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };


  // ====================== RENDU CONDITIONNEL ======================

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

      {/* En-tête avec titre et bouton de création */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">📄 Mes Articles</h1>
          <p className="text-gray-500 mt-1">{articles.length} article(s)</p>
        </div>

        {/* Bouton pour créer un nouvel article */}
        <Link
          to="/create-article"
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
        >
          ✍️ Nouvel Article
        </Link>
      </div>

      {/* ====================== ÉTAT VIDE ====================== */}
      {articles.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">✍️</p>
          <p className="text-gray-400 text-lg">
            Vous n'avez pas encore d'articles
          </p>
        </div>
      ) : (

        /* ====================== LISTE DES ARTICLES ====================== */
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