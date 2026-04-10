// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// useState : Hook React pour gérer les états locaux (menu, like, compteur)
import { useState } from 'react';

// Link : Composant React Router pour la navigation sans rechargement de page
import { Link } from 'react-router-dom';

// useAuth : Hook personnalisé pour accéder aux données de l'utilisateur connecté
import { useAuth } from '../../context/AuthContext';

// deleteArticle : Fonction API pour supprimer un article via le backend Flask
import { deleteArticle } from '../../services/api';

// Avatar : Composant réutilisable qui affiche l'initiale dans un cercle coloré
import Avatar from '../common/Avatar';


// ============================================================
// COMPOSANT POSTCARD
// ============================================================
// Ce composant représente une carte de publication dans le fil d'actualité
// Il affiche : l'auteur, la date, le contenu, les stats et les boutons d'action
// Style inspiré de Facebook/Instagram
//
// Props :
//   - article  : objet contenant les données de l'article (titre, contenu, auteur, etc.)
//   - onDelete : fonction callback appelée après suppression pour mettre à jour la liste
// ============================================================

export default function PostCard({ article, onDelete }) {

  // Récupérer l'utilisateur connecté depuis le contexte d'authentification
  const { user } = useAuth();

  // ---- ÉTATS LOCAUX ----

  // showMenu : contrôle l'affichage du menu contextuel (3 points : modifier, supprimer, etc.)
  const [showMenu, setShowMenu] = useState(false);

  // liked : indique si l'utilisateur a aimé cette publication (true/false)
  const [liked, setLiked] = useState(false);

  // likesCount : nombre de "j'aime" affiché
  // Math.floor(Math.random() * 50) génère un nombre aléatoire entre 0 et 49
  // (simulation, car les likes ne sont pas encore en base de données)
  const [likesCount, setLikesCount] = useState(Math.floor(Math.random() * 50));

  // isOwner : vérifie si l'utilisateur connecté est l'auteur de cet article
  // Si oui, il pourra voir les options "Modifier" et "Supprimer"
  const isOwner = user && user.id === article.user_id;


  // ============================================================
  // FONCTION DE SUPPRESSION
  // ============================================================
  // Demande une confirmation puis supprime l'article via l'API

  const handleDelete = async () => {
    // Afficher une boîte de dialogue de confirmation
    if (window.confirm('Supprimer cette publication ?')) {
      try {
        // Appel API : DELETE /api/articles/{id}
        // Supprime l'article de la base de données PostgreSQL
        await deleteArticle(article.id);

        // Notifier le composant parent (Feed) pour retirer l'article de la liste
        if (onDelete) onDelete(article.id);
      } catch (err) {
        console.error(err);
      }
    }
    // Fermer le menu contextuel dans tous les cas
    setShowMenu(false);
  };


  // ============================================================
  // FONCTION LIKE / UNLIKE
  // ============================================================
  // Bascule l'état du like et ajuste le compteur
  // (Simulation côté frontend uniquement, pas sauvegardé en BDD)

  const handleLike = () => {
    // Inverser l'état du like
    setLiked(!liked);

    // Ajuster le compteur :
    //   - Si déjà liké → on retire 1 (unlike)
    //   - Si pas liké  → on ajoute 1 (like)
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };


  // ============================================================
  // RENDU DU COMPOSANT
  // ============================================================

  return (
    // Conteneur principal de la carte
    // rounded-xl : coins très arrondis
    // shadow-sm : légère ombre
    // overflow-hidden : cache tout ce qui dépasse (pour la barre de couleur)
    // mb-4 : marge en bas pour espacer les cartes
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-4 overflow-hidden">

      {/* ================================================================ */}
      {/* EN-TÊTE : Avatar + Nom de l'auteur + Date + Menu 3 points        */}
      {/* ================================================================ */}
      <div className="p-4 flex items-center justify-between">

        {/* ---- Partie gauche : Avatar + Infos auteur ---- */}
        <div className="flex items-center space-x-3">

          {/* Avatar de l'auteur de l'article */}
          <Avatar name={article.author_name} size="md" variant="mint" />

          <div>
            {/* Nom de l'auteur - souligné au survol comme un lien */}
            <p className="font-bold text-gray-800 text-sm hover:underline cursor-pointer">
              {article.author_name}
            </p>

            {/* Date de publication + Icône de visibilité */}
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <span>
                {/* Formater la date en français : "18 mars, 22:30" */}
                {new Date(article.created_at).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
              {/* Séparateur point */}
              <span>·</span>
              {/* 🌍 si public, 🔒 si privé */}
              <span>{article.is_public ? '🌍' : '🔒'}</span>
            </div>
          </div>
        </div>

        {/* ---- Partie droite : Menu contextuel (3 points verticaux) ---- */}
        <div className="relative">

          {/* Bouton 3 points : ouvre/ferme le menu déroulant */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            {/* Icône SVG : 3 points verticaux */}
            <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>

          {/* Menu déroulant : affiché seulement quand showMenu est true */}
          {showMenu && (
            <>
              {/* Overlay transparent : couvre tout l'écran */}
              {/* Quand on clique n'importe où en dehors du menu, il se ferme */}
              <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />

              {/* Menu déroulant avec les options */}
              <div className="absolute right-0 mt-1 w-52 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-20">

                {/* Options visibles UNIQUEMENT par l'auteur de l'article */}
                {isOwner && (
                  <>
                    {/* Lien vers la page de modification de l'article */}
                    <Link
                      to={`/edit-article/${article.id}`}
                      className="flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700"
                    >
                      <span>✏️</span><span>Modifier</span>
                    </Link>

                    {/* Bouton de suppression - couleur rouge */}
                    <button
                      onClick={handleDelete}
                      className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-red-50 text-sm text-[#ef4444] text-left"
                    >
                      <span>🗑️</span><span>Supprimer</span>
                    </button>
                  </>
                )}

                {/* Option disponible pour tout le monde : copier le lien */}
                <button className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700 text-left">
                  <span>🔗</span><span>Copier le lien</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ================================================================ */}
      {/* CONTENU DE LA PUBLICATION : Titre + Texte                        */}
      {/* ================================================================ */}
      <div className="px-4 pb-3">

        {/* Titre de l'article en gras */}
        <h3 className="font-bold text-gray-900 text-base mb-2">{article.title}</h3>

        {/* Contenu/texte de l'article */}
        {/* whitespace-pre-wrap : conserve les retours à la ligne du texte original */}
        {/* leading-relaxed : espacement entre les lignes plus aéré */}
        <p className="text-gray-700 text-sm whitespace-pre-wrap leading-relaxed">
          {article.content}
        </p>
      </div>

      {/* ================================================================ */}
      {/* BARRE DE COULEUR ACCENT                                          */}
      {/* ================================================================ */}
      {/* Fine barre dégradée qui sépare le contenu des actions */}
      {/* Couleurs : bleu ardoise → bleu-vert → vert émeraude */}
      <div className="h-0.5 bg-gradient-to-r from-[#5b7fa6] via-[#4a9a8a] to-[#2eb89a]"></div>

      {/* ================================================================ */}
      {/* STATISTIQUES : Nombre de likes et de commentaires                */}
      {/* ================================================================ */}
      <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-500">

        {/* Compteur de likes avec icône */}
        <div className="flex items-center space-x-1">
          {/* Affiche ❤️ si liké, 👍 sinon */}
          {liked ? (
            <span className="text-base">❤️</span>
          ) : (
            <span className="text-base">👍</span>
          )}
          {/* Nombre de likes */}
          <span className="font-medium">{likesCount}</span>
        </div>

        {/* Compteur de commentaires (nombre aléatoire simulé) */}
        <span className="hover:underline cursor-pointer">
          {Math.floor(Math.random() * 15)} commentaires
        </span>
      </div>

      {/* ================================================================ */}
      {/* BOUTONS D'ACTION : J'aime, Commenter, Partager                   */}
      {/* ================================================================ */}
      {/* Barre d'actions en bas de la carte, séparée par une bordure */}
      <div className="px-4 py-1 flex items-center justify-around border-t border-gray-100">

        {/* ---- Bouton J'aime / J'adore ---- */}
        {/* Change de couleur et de texte quand l'utilisateur like */}
        {/*   - Non liké : gris + 👍 + "J'aime" */}
        {/*   - Liké     : rouge + ❤️ + "J'adore" */}
        <button
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg hover:bg-[#2eb89a]/5 transition-colors ${
            liked ? 'text-[#ef4444]' : 'text-gray-600'
          }`}
        >
          <span className="text-lg">{liked ? '❤️' : '👍'}</span>
          <span className="font-medium text-sm">{liked ? "J'adore" : "J'aime"}</span>
        </button>

        {/* ---- Bouton Commenter ---- */}
        {/* (Fonctionnalité visuelle uniquement, pas encore connecté au backend) */}
        <button className="flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg hover:bg-[#2eb89a]/5 transition-colors text-gray-600">
          <span className="text-lg">💬</span>
          <span className="font-medium text-sm">Commenter</span>
        </button>

        {/* ---- Bouton Partager ---- */}
        {/* (Fonctionnalité visuelle uniquement, pas encore connecté au backend) */}
        <button className="flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg hover:bg-[#2eb89a]/5 transition-colors text-gray-600">
          <span className="text-lg">🔗</span>
          <span className="font-medium text-sm">Partager</span>
        </button>
      </div>
    </div>
  );
}