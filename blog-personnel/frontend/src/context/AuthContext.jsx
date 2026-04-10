// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// createContext : Crée un "contexte" React qui permet de partager des données
//                 entre tous les composants sans passer par les props
// useState     : Hook pour gérer l'état local (user, loading)
// useContext   : Hook pour consommer/lire les données d'un contexte
// useEffect    : Hook pour exécuter du code au chargement du composant
import { createContext, useState, useContext, useEffect } from 'react';

// getMe : Fonction API qui appelle GET /api/auth/me pour récupérer
//          les informations de l'utilisateur connecté à partir de son token JWT
import { getMe } from '../services/api';


// ============================================================
// CRÉATION DU CONTEXTE D'AUTHENTIFICATION
// ============================================================
// Le contexte est comme un "conteneur global" qui stocke les données
// d'authentification (utilisateur connecté, fonctions de connexion/déconnexion)
// et les rend accessibles à tous les composants de l'application
const AuthContext = createContext();


// ============================================================
// HOOK PERSONNALISÉ : useAuth
// ============================================================
// Raccourci pour accéder au contexte d'authentification
// Au lieu d'écrire useContext(AuthContext) dans chaque composant,
// on écrit simplement useAuth()
//
// Exemple d'utilisation dans un composant :
//   const { user, loginUser, logoutUser } = useAuth();
export const useAuth = () => useContext(AuthContext);


// ============================================================
// COMPOSANT AUTHPROVIDER
// ============================================================
// Ce composant "enveloppe" toute l'application (dans App.jsx)
// Il fournit les données d'authentification à tous les composants enfants
//
// Props :
//   - children : tous les composants enfants qui seront englobés
//                (Router, pages, etc.)
//
// Fonctionnement :
//   1. Au chargement → vérifie si un token JWT existe dans localStorage
//   2. Si oui → appelle l'API pour récupérer les données de l'utilisateur
//   3. Si non → l'utilisateur n'est pas connecté (user = null)
// ============================================================

export function AuthProvider({ children }) {

  // ---- ÉTATS LOCAUX ----

  // user : stocke les données de l'utilisateur connecté
  //   - null           → pas connecté
  //   - { id, full_name, username, ... } → connecté
  const [user, setUser] = useState(null);

  // loading : indique si la vérification du token est en cours
  //   - true  → on vérifie encore si l'utilisateur est connecté
  //   - false → la vérification est terminée
  // Cet état empêche un "flash" de la page de login au chargement
  const [loading, setLoading] = useState(true);


  // ============================================================
  // EFFET AU CHARGEMENT : VÉRIFICATION DU TOKEN
  // ============================================================
  // S'exécute UNE SEULE FOIS au premier rendu du composant ([] = aucune dépendance)
  // Objectif : vérifier si l'utilisateur était déjà connecté avant de recharger la page

  useEffect(() => {

    // Étape 1 : Récupérer le token JWT stocké dans le navigateur
    // localStorage persiste même après la fermeture du navigateur
    const token = localStorage.getItem('token');

    // Étape 2 : Si un token existe, vérifier qu'il est encore valide
    if (token) {

      // Appel API : GET /api/auth/me
      // Le token est automatiquement ajouté dans le header par l'intercepteur Axios
      // Le backend vérifie le token et renvoie les données de l'utilisateur
      getMe()
        .then((res) => {
          // ✅ Token valide → stocker les données de l'utilisateur dans l'état
          // res.data.user contient : { id, full_name, username, created_at }
          setUser(res.data.user);
        })
        .catch(() => {
          // ❌ Token invalide ou expiré → nettoyer le localStorage
          // L'utilisateur devra se reconnecter
          localStorage.removeItem('token');
          setUser(null);
        })
        .finally(() => {
          // Dans tous les cas (succès ou erreur), la vérification est terminée
          setLoading(false);
        });

    } else {
      // Pas de token dans localStorage → l'utilisateur n'est pas connecté
      // On arrête le chargement immédiatement
      setLoading(false);
    }

  }, []); // [] = exécuté une seule fois au montage du composant


  // ============================================================
  // FONCTION DE CONNEXION
  // ============================================================
  // Appelée depuis la page Login après une authentification réussie
  // Stocke le token JWT dans localStorage et met à jour l'état user
  //
  // Paramètres :
  //   - token    : le JWT reçu du backend (ex: "eyJhbGciOi...")
  //   - userData : les données de l'utilisateur (ex: { id: 1, full_name: "Alice", ... })

  const loginUser = (token, userData) => {
    // Sauvegarder le token dans le navigateur pour les prochaines requêtes API
    // Ce token sera lu par l'intercepteur Axios et ajouté au header Authorization
    localStorage.setItem('token', token);

    // Mettre à jour l'état : l'utilisateur est maintenant connecté
    // Tous les composants qui utilisent useAuth() seront re-rendus
    setUser(userData);
  };


  // ============================================================
  // FONCTION DE DÉCONNEXION
  // ============================================================
  // Appelée quand l'utilisateur clique sur "Déconnexion" dans la navbar
  // Supprime le token et remet l'état user à null

  const logoutUser = () => {
    // Supprimer le token du navigateur
    // Les prochaines requêtes API n'auront plus de token → erreur 401
    localStorage.removeItem('token');

    // Remettre l'utilisateur à null → il n'est plus connecté
    // Le composant PrivateRoute détectera que user est null
    // et redirigera vers la page de login
    setUser(null);
  };


  // ============================================================
  // RENDU : FOURNIR LE CONTEXTE À TOUS LES ENFANTS
  // ============================================================
  // AuthContext.Provider rend les données disponibles à tous les composants enfants
  // via le hook useAuth()
  //
  // Valeurs partagées :
  //   - user      : données de l'utilisateur connecté (ou null)
  //   - loading   : true pendant la vérification initiale du token
  //   - loginUser : fonction pour connecter un utilisateur
  //   - logoutUser: fonction pour déconnecter un utilisateur

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, logoutUser }}>
      {/* children = tous les composants enfants (Router, pages, etc.) */}
      {/* Ils peuvent tous accéder à user, loginUser, logoutUser via useAuth() */}
      {children}
    </AuthContext.Provider>
  );
}