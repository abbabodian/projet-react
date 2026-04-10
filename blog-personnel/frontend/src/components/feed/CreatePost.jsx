// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// useState : Hook React pour gérer l'état local du composant
import { useState } from 'react';

// useAuth : Hook personnalisé pour accéder aux données de l'utilisateur connecté
import { useAuth } from '../../context/AuthContext';

// createArticle : Fonction API pour envoyer un nouvel article au backend
import { createArticle } from '../../services/api';

// Avatar : Composant réutilisable qui affiche l'initiale de l'utilisateur dans un cercle coloré
import Avatar from '../common/Avatar';


// ============================================================
// COMPOSANT CREATEPOST
// ============================================================
// Ce composant permet à l'utilisateur de créer une nouvelle publication
// Il a deux modes :
//   1. Mode compact  → Simple bouton "Quoi de neuf ?" (comme Facebook)
//   2. Mode étendu   → Formulaire complet avec titre, contenu et options
//
// Props :
//   - onPostCreated : fonction callback appelée après la création d'un post
//                     pour rafraîchir la liste des posts dans le composant parent
// ============================================================

export default function CreatePost({ onPostCreated }) {

  // Récupérer les données de l'utilisateur connecté depuis le contexte
  const { user } = useAuth();

  // ---- ÉTATS LOCAUX ----

  // isExpanded : contrôle si le formulaire est en mode compact ou étendu
  const [isExpanded, setIsExpanded] = useState(false);

  // title : stocke le titre de la publication saisi par l'utilisateur
  const [title, setTitle] = useState('');

  // content : stocke le contenu/texte de la publication
  const [content, setContent] = useState('');

  // isPublic : détermine si la publication est publique (true) ou privée (false)
  // Par défaut, les publications sont publiques
  const [isPublic, setIsPublic] = useState(true);


  // ============================================================
  // FONCTION DE SOUMISSION DU FORMULAIRE
  // ============================================================
  // Envoie les données de la publication au backend via l'API
  // Puis réinitialise le formulaire et notifie le composant parent

  const handleSubmit = async (e) => {
    // Empêcher le rechargement de la page (comportement par défaut d'un formulaire)
    e.preventDefault();

    try {
      // Appel API : envoyer la publication au backend Flask
      // Le backend va créer un nouvel enregistrement dans la table "articles"
      await createArticle({
        title,                    // Titre de l'article
        content,                  // Contenu de l'article
        is_public: isPublic,      // Visibilité : public ou privé
        allow_comments: true      // Par défaut, les commentaires sont autorisés
      });

      // Réinitialiser tous les champs du formulaire
      setTitle('');
      setContent('');

      // Replier le formulaire en mode compact
      setIsExpanded(false);

      // Notifier le composant parent (Feed) pour qu'il recharge la liste des posts
      if (onPostCreated) onPostCreated();
    } catch (err) {
      // En cas d'erreur (réseau, serveur...), afficher dans la console
      console.error(err);
    }
  };


  // ============================================================
  // RENDU DU COMPOSANT
  // ============================================================

  return (
    // Conteneur principal : carte blanche avec ombre et bordure arrondie
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">

      {/* ======== MODE COMPACT (formulaire replié) ======== */}
      {/* Affiché quand isExpanded est false */}
      {/* L'utilisateur voit juste son avatar et un bouton "Quoi de neuf ?" */}

      {!isExpanded ? (
        <div>
          {/* Ligne principale : Avatar + Bouton d'ouverture */}
          <div className="flex items-center space-x-3">

            {/* Avatar de l'utilisateur connecté */}
            <Avatar name={user?.full_name} size="md" variant="mint" />

            {/* Bouton qui ouvre le formulaire complet quand on clique dessus */}
            {/* Ressemble à un champ de texte mais c'est un bouton */}
            <button
              onClick={() => setIsExpanded(true)}
              className="flex-1 bg-[#f0f2f5] hover:bg-gray-200 rounded-full px-4 py-3 text-left text-gray-500 transition-colors text-sm"
            >
              {/* Affiche le prénom de l'utilisateur (premier mot du nom complet) */}
              Quoi de neuf, {user?.full_name?.split(' ')[0]} ?
            </button>
          </div>

          {/* Séparateur horizontal */}
          <hr className="my-3" />

          {/* Boutons d'action rapide : Photo, Vidéo, Humeur */}
          {/* Chacun ouvre le formulaire complet quand on clique */}
          <div className="flex items-center justify-around">

            {/* Bouton Photo - accent rouge */}
            <button
              onClick={() => setIsExpanded(true)}
              className="flex items-center space-x-2 px-4 py-2 hover:bg-[#ef4444]/5 rounded-lg transition-colors"
            >
              <span className="text-[#ef4444] text-lg">📷</span>
              <span className="text-sm font-medium text-gray-600">Photo</span>
            </button>

            {/* Bouton Vidéo - accent vert menthe */}
            <button
              onClick={() => setIsExpanded(true)}
              className="flex items-center space-x-2 px-4 py-2 hover:bg-[#2eb89a]/5 rounded-lg transition-colors"
            >
              <span className="text-[#2eb89a] text-lg">🎥</span>
              <span className="text-sm font-medium text-gray-600">Vidéo</span>
            </button>

            {/* Bouton Humeur - accent bleu ardoise */}
            <button
              onClick={() => setIsExpanded(true)}
              className="flex items-center space-x-2 px-4 py-2 hover:bg-[#5b7fa6]/5 rounded-lg transition-colors"
            >
              <span className="text-[#5b7fa6] text-lg">😊</span>
              <span className="text-sm font-medium text-gray-600">Humeur</span>
            </button>
          </div>
        </div>
      ) : (

        /* ======== MODE ÉTENDU (formulaire complet) ======== */
        /* Affiché quand isExpanded est true */
        /* L'utilisateur peut saisir un titre, un contenu et choisir la visibilité */

        <form onSubmit={handleSubmit} className="space-y-3">

          {/* ---- En-tête du formulaire : Avatar + Nom + Visibilité + Bouton fermer ---- */}
          <div className="flex items-center justify-between">

            {/* Partie gauche : Avatar et infos utilisateur */}
            <div className="flex items-center space-x-3">

              {/* Avatar de l'utilisateur */}
              <Avatar name={user?.full_name} size="md" variant="mint" />

              <div>
                {/* Nom de l'utilisateur */}
                <p className="font-semibold text-gray-800 text-sm">{user?.full_name}</p>

                {/* Bouton pour basculer entre Public et Privé */}
                {/* Chaque clic inverse la valeur de isPublic */}
                <button
                  type="button"
                  onClick={() => setIsPublic(!isPublic)}
                  className="text-xs text-gray-500 flex items-center space-x-1 hover:text-[#2eb89a]"
                >
                  {/* Affiche l'icône et le texte selon l'état */}
                  <span>{isPublic ? '🌍 Public' : '🔒 Privé'}</span>

                  {/* Petite flèche vers le bas (icône SVG) */}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Partie droite : Bouton pour fermer/replier le formulaire */}
            {/* Réinitialise aussi les champs titre et contenu */}
            <button
              type="button"
              onClick={() => { setIsExpanded(false); setTitle(''); setContent(''); }}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              {/* Icône X (croix) en SVG */}
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* ---- Champ Titre ---- */}
          {/* Champ de saisie pour le titre de la publication */}
          {/* Style minimaliste sans bordure visible (juste le texte) */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre de votre publication..."
            className="w-full px-0 py-2 border-none focus:ring-0 outline-none text-lg font-semibold text-gray-800 placeholder-gray-400"
            required  // Le titre est obligatoire
          />

          {/* ---- Champ Contenu ---- */}
          {/* Zone de texte pour le contenu de la publication */}
          {/* 4 lignes visibles, pas de redimensionnement possible */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`Exprimez-vous, ${user?.full_name?.split(' ')[0]}...`}
            rows={4}
            className="w-full px-0 py-2 border-none focus:ring-0 outline-none resize-none text-gray-700 placeholder-gray-400 text-sm"
            required  // Le contenu est obligatoire
          />

          {/* ---- Bouton Publier ---- */}
          {/* Désactivé (grisé) si le titre ou le contenu est vide */}
          {/* Actif avec la couleur verte menthe quand les deux champs sont remplis */}
          <button
            type="submit"
            disabled={!title.trim() || !content.trim()}
            className="w-full py-2.5 bg-[#2eb89a] hover:bg-[#279e85] disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-lg font-semibold transition-colors shadow-sm"
          >
            Publier
          </button>
        </form>
      )}
    </div>
  );
}