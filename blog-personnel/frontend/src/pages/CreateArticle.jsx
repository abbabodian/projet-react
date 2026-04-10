// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// useState : Hook React pour gérer l'état local (message d'erreur)
import { useState } from 'react';

// useNavigate : Hook React Router pour rediriger l'utilisateur vers une autre page
// après la création réussie de l'article
import { useNavigate } from 'react-router-dom';

// createArticle : Fonction API qui envoie une requête POST /api/articles/
// au backend Flask pour créer un nouvel article dans la base de données PostgreSQL
import { createArticle } from '../services/api';

// ArticleForm : Composant réutilisable qui contient le formulaire
// avec les champs titre, contenu, visibilité et commentaires
// Ce même composant est aussi utilisé dans EditArticle.jsx pour la modification
import ArticleForm from '../components/ArticleForm';


// ============================================================
// COMPOSANT CREATEARTICLE
// ============================================================
// Page dédiée à la création d'un nouvel article
// L'utilisateur remplit un formulaire (titre, contenu, options)
// puis l'article est envoyé au backend et sauvegardé en BDD
//
// Flux :
//   1. L'utilisateur remplit le formulaire
//   2. Il clique sur "Publier"
//   3. Les données sont envoyées au backend (POST /api/articles/)
//   4. Si succès → redirection vers la page "Mes Articles"
//   5. Si erreur → affichage du message d'erreur
// ============================================================

export default function CreateArticle() {

  // ---- ÉTATS LOCAUX ----

  // error : stocke le message d'erreur à afficher en cas de problème
  //   - ''              → pas d'erreur, rien n'est affiché
  //   - 'Titre requis'  → un message d'erreur s'affiche en rouge
  const [error, setError] = useState('');

  // navigate : fonction qui permet de rediriger l'utilisateur vers une autre URL
  // Exemple : navigate('/my-articles') → redirige vers la liste des articles
  const navigate = useNavigate();


  // ============================================================
  // FONCTION DE SOUMISSION DU FORMULAIRE
  // ============================================================
  // Appelée par le composant ArticleForm quand l'utilisateur clique sur "Publier"
  //
  // Paramètre :
  //   - data : objet contenant les données du formulaire
  //     {
  //       title: "Mon article",
  //       content: "Le contenu...",
  //       is_public: true,
  //       allow_comments: true
  //     }

  const handleSubmit = async (data) => {

    // Réinitialiser le message d'erreur avant chaque tentative
    setError('');

    try {
      // Appel API : POST /api/articles/
      // Envoie les données au backend Flask
      // Le backend crée un nouvel enregistrement dans la table "articles" de PostgreSQL
      // Le user_id est automatiquement récupéré depuis le token JWT côté backend
      await createArticle(data);

      // ✅ Succès : rediriger l'utilisateur vers la page "Mes Articles"
      // Il pourra y voir son nouvel article dans la liste
      navigate('/my-articles');

    } catch (err) {
      // ❌ Erreur : afficher le message d'erreur retourné par le backend
      // err.response?.data?.error → message d'erreur du backend (ex: "Titre requis")
      // Si le backend ne renvoie pas de message, on affiche un message par défaut
      setError(err.response?.data?.error || 'Erreur lors de la création');
    }
  };


  // ============================================================
  // RENDU DU COMPOSANT
  // ============================================================

  return (
    // Conteneur principal : centré, largeur max 768px (max-w-3xl)
    // px-4 : padding horizontal
    // py-8 : padding vertical
    <div className="max-w-3xl mx-auto px-4 py-8">

      {/* Titre de la page */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">✍️ Nouvel Article</h1>

      {/* Sous-titre descriptif */}
      <p className="text-gray-500 mb-8">Partagez vos idées avec le monde</p>

      {/* ---- Message d'erreur (affiché uniquement si error n'est pas vide) ---- */}
      {/* Fond rouge clair, texte rouge, coins arrondis */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* ---- Carte contenant le formulaire ---- */}
      {/* Fond blanc, ombre, coins très arrondis, padding intérieur */}
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">

        {/* Composant ArticleForm : formulaire réutilisable */}
        {/* Props passées : */}
        {/*   - onSubmit   : fonction appelée quand le formulaire est soumis */}
        {/*   - buttonText : texte affiché sur le bouton de soumission */}
        <ArticleForm onSubmit={handleSubmit} buttonText="🚀 Publier l'article" />

      </div>
    </div>
  );
}