// ============================================================
// IMPORTATION DES DÉPENDANCES
// ============================================================

// React Router : gestion de la navigation entre les pages
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Contexte d'authentification : gère l'état de connexion (user, token)
import { AuthProvider } from './context/AuthContext';

// Composant de protection : empêche l'accès aux pages sans être connecté
import PrivateRoute from './components/PrivateRoute';

// ============================================================
// IMPORTATION DES PAGES
// ============================================================

// Pages publiques (accessibles sans connexion)
import Login from './pages/Login';           // Page de connexion
import Register from './pages/Register';     // Page d'inscription

// Pages privées (nécessitent une connexion)
import Feed from './pages/Feed';             // Fil d'actualité (page d'accueil après connexion)
import MyArticles from './pages/MyArticles'; // Liste des articles de l'utilisateur connecté
import CreateArticle from './pages/CreateArticle'; // Formulaire de création d'article
import EditArticle from './pages/EditArticle';     // Formulaire de modification d'article
import Friends from './pages/Friends';       // Gestion des amis (liste + demandes reçues)
import SearchUsers from './pages/SearchUsers'; // Recherche et ajout d'utilisateurs


// ============================================================
// COMPOSANT PRINCIPAL DE L'APPLICATION
// ============================================================
function App() {
  return (
    // AuthProvider : fournit le contexte d'authentification à toute l'application
    // Tous les composants enfants peuvent accéder à user, loginUser, logoutUser
    <AuthProvider>

      {/* Router : active le système de navigation (URLs) dans l'application */}
      <Router>

        {/* Routes : conteneur qui définit toutes les routes de l'application */}
        <Routes>

          {/* ======== ROUTES PUBLIQUES ======== */}
          {/* Accessibles par tout le monde, même sans être connecté */}

          {/* /login → Page de connexion */}
          <Route path="/login" element={<Login />} />

          {/* /register → Page d'inscription */}
          <Route path="/register" element={<Register />} />


          {/* ======== ROUTES PRIVÉES (PROTÉGÉES) ======== */}
          {/* Encapsulées dans <PrivateRoute> qui vérifie si l'utilisateur est connecté */}
          {/* Si non connecté → redirige automatiquement vers /login */}

          {/* /feed → Fil d'actualité (mes articles + ceux de mes amis) */}
          <Route 
            path="/feed" 
            element={
              <PrivateRoute>
                <Feed />
              </PrivateRoute>
            } 
          />

          {/* /my-articles → Liste de mes propres articles */}
          <Route 
            path="/my-articles" 
            element={
              <PrivateRoute>
                <MyArticles />
              </PrivateRoute>
            } 
          />

          {/* /create-article → Formulaire pour créer un nouvel article */}
          <Route 
            path="/create-article" 
            element={
              <PrivateRoute>
                <CreateArticle />
              </PrivateRoute>
            } 
          />

          {/* /edit-article/:id → Formulaire pour modifier un article existant */}
          {/* :id est un paramètre dynamique (ex: /edit-article/5) */}
          <Route 
            path="/edit-article/:id" 
            element={
              <PrivateRoute>
                <EditArticle />
              </PrivateRoute>
            } 
          />

          {/* /friends → Page de gestion des amis (liste + demandes reçues) */}
          <Route 
            path="/friends" 
            element={
              <PrivateRoute>
                <Friends />
              </PrivateRoute>
            } 
          />

          {/* /search → Recherche d'utilisateurs et ajout d'amis */}
          <Route 
            path="/search" 
            element={
              <PrivateRoute>
                <SearchUsers />
              </PrivateRoute>
            } 
          />


          {/* ======== ROUTE PAR DÉFAUT ======== */}
          {/* Toute URL non reconnue redirige vers le fil d'actualité */}
          {/* path="*" capture toutes les URLs qui ne correspondent à aucune route */}
          <Route path="*" element={<Navigate to="/feed" />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

// Exportation du composant pour être utilisé dans main.jsx
export default App;