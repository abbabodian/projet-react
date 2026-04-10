// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// useState  : Hook React pour gérer les états (article, erreur, chargement)
// useEffect : Hook React pour charger les données de l'article au montage
import { useState, useEffect } from 'react';

// useNavigate : Pour rediriger l'utilisateur après la modification
// useParams   : Pour récupérer l'ID de l'article depuis l'URL (ex: /edit-article/5)
import { useNavigate, useParams } from 'react-router-dom';

// getArticle    : Fonction API pour récupérer un article par son ID
// updateArticle : Fonction API pour mettre à jour un article existant
import { getArticle, updateArticle } from '../services/api';

// ArticleForm : Composant réutilisable qui contient le formulaire (titre, contenu, options)
// Ce même composant est utilisé dans CreateArticle.jsx
import ArticleForm from '../components/ArticleForm';


// ============================================================
// COMPOSANT EDITARTICLE
// ============================================================
// Cette page permet à l'utilisateur de modifier un article existant.
//
// Fonctionnement :
//   1. Récupère l'ID de l'article depuis l'URL (via useParams)
//   2. Charge les données de l'article depuis le backend
//   3. Affiche un formulaire pré-rempli avec ArticleForm
//   4. À la soumission, met à jour l'article via l'API
//   5. Redirige vers "Mes Articles" en cas de succès
// ============================================================

export default function EditArticle() {

  // Récupération de l'ID de l'article depuis l'URL
  // Exemple : si l'URL est "/edit-article/42", alors id = "42"
  const { id } = useParams();

  // ---- ÉTATS LOCAUX ----

  // article : contient les données de l'article à modifier (titre, contenu, etc.)
  const [article, setArticle] = useState(null);

  // error : message d'erreur à afficher à l'utilisateur
  const [error, setError] = useState('');

  // loading : indique si les données de l'article sont en cours de chargement
  const [loading, setLoading] = useState(true);

  // navigate : fonction pour rediriger l'utilisateur après modification
  const navigate = useNavigate();


  // ============================================================
  // CHARGEMENT DE L'ARTICLE AU MONTAGE DU COMPOSANT
  // ============================================================
  // useEffect s'exécute à chaque fois que "id" change (dans le cas où l'utilisateur
  // navigue directement d'un article à un autre sans recharger la page)

  useEffect(() => {
    // Appel API : GET /api/articles/{id}
    // Récupère les informations complètes de l'article
    getArticle(id)
      .then((res) => {
        // Succès : on stocke les données de l'article
        setArticle(res.data.article);
      })
      .catch((err) => {
        // Erreur (article non trouvé, droits insuffisants, etc.)
        setError('Article non trouvé');
      })
      .finally(() => {
        // Dans tous les cas, on arrête l'état de chargement
        setLoading(false);
      });
  }, [id]); // Dépendance sur "id" → se relance si l'ID change


  // ============================================================
  // FONCTION DE SOUMISSION DU FORMULAIRE
  // ============================================================
  // Appelée par ArticleForm quand l'utilisateur clique sur "Sauvegarder"

  const handleSubmit = async (data) => {
    // Réinitialiser le message d'erreur avant chaque tentative
    setError('');

    try {
      // Appel API : PUT /api/articles/{id}
      // Envoie les nouvelles données pour mettre à jour l'article
      await updateArticle(id, data);

      // Redirection vers la liste des articles de l'utilisateur
      navigate('/my-articles');
    } catch (err) {
      // Affichage d'un message d'erreur (ex: "Non autorisé", "Titre requis", etc.)
      setError(err.response?.data?.error || 'Erreur lors de la modification');
    }
  };


  // ============================================================
  // RENDU CONDITIONNEL
  // ============================================================

  // Affichage pendant le chargement des données de l'article
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-gray-400 text-lg">Chargement...</div>
      </div>
    );
  }

  // Rendu principal une fois les données chargées
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">

      {/* Titre de la page */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">✏️ Modifier l'Article</h1>
      
      {/* Sous-titre descriptif */}
      <p className="text-gray-500 mb-8">Mettez à jour votre article</p>

      {/* Message d'erreur (affiché seulement s'il y en a un) */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Carte contenant le formulaire de modification */}
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        
        {/* ArticleForm est réutilisé ici avec des props différentes :
            - initialData : pré-remplit le formulaire avec les données existantes
            - buttonText  : change le texte du bouton */}
        <ArticleForm
          initialData={article}
          onSubmit={handleSubmit}
          buttonText="💾 Sauvegarder les modifications"
        />
      </div>
    </div>
  );
}