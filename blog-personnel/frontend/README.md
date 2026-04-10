### README.md  

---

## 📝 Blog Personnel (React + Flask + PostgreSQL)  

Un blog personnel style réseau social moderne.  

---

### 🛠️ Stack Technique  

**Backend**  
- Python 3.10+  
- Flask (API REST)  
- PostgreSQL (BDD)  
- Flask-SQLAlchemy (ORM)  
- Flask-JWT-Extended (Authentification)  
- Flask-CORS  

**Frontend**  
- React 18 + Vite  
- React Router v6  
- Axios  
- TailwindCSS  

---

#### 📦 Backend — Installation  

1.  Créez la base de données PostgreSQL :  

```bash
psql -U postgres -c "CREATE DATABASE blog_personnel;"
```

2.  Clonez le dépôt et entrez dans le dossier `backend` :

```bash
cd backend
```

3.  Installez les dépendances :  

```bash
python -m venv venv          # Crée un environnement virtuel
source venv/bin/activate     # Linux/macOS
venv\Scripts\activate        # Windows (CMD/PowerShell)
pip install -r requirements.txt
```

⚠️ **Important** :  
`psycopg2` **n’est pas dans `requirements.txt`**. Installez-le manuellement :  

```bash
pip install psycopg2-binary
```

4.  Créez le fichier `.env` à la racine du backend avec vos identifiants PostgreSQL :

```env
DATABASE_URL=postgresql://postgres:VOTRE_MOT_DE_PASSE@localhost:5432/blog_personnel
JWT_SECRET_KEY=une_cle_secrete_tres_longue_et_complexe
```

5.  Lancez le serveur Flask :  

```bash
python app.py
```
➡️ L’API est accessible à : `http://localhost:5000`  

---

#### 🌐 Frontend — Installation  

Dans un **nouveau terminal** :

```bash
cd frontend
npm install
npm run dev
```
➡️ L’application est accessible à : `http://localhost:5173`  

---

### 🔐 Authentification  

- **Inscription** : `POST /api/auth/register`  
  ```json
  {
    "full_name": "Jean Dupont",
    "username": "jean_dupont",
    "password": "monSuperMotDePasse"
  }
  ```

- **Connexion** : `POST /api/auth/login`  
  ```json
  {
    "username": "jean_dupont",
    "password": "monSuperMotDePasse"
  }
  ```
  Réponse contient un `access_token` (JWT) à utiliser dans le header `Authorization: Bearer <token>`.

---

### 📡 Principaux Endpoints  

| Méthode | URL                          | Description                               |
|---------|------------------------------|-------------------------------------------|
| `GET`   | `/api/articles/dashboard`     | Fil d’actualité (mes articles + amis)     |
| `GET`   | `/api/articles/mine`          | Mes propres articles                      |
| `POST`  | `/api/articles/`              | Créer un article                          |
| `PUT`   | `/api/articles/:id`           | Modifier un article (propriétaire uniquement) |
| `DELETE`| `/api/articles/:id`           | Supprimer un article                      |
| `GET`   | `/api/friends/`              | Liste de mes amis                         |
| `GET`   | `/api/friends/requests`      | Demandes d’amitié reçues                  |
| `POST`  | `/api/friends/request/:userId`| Envoyer une demande d’amitié              |
| `PUT`   | `/api/friends/accept/:id`    | Accepter une demande                       |
| `DELETE`| `/api/friends/reject/:id`    | Rejeter une demande / supprimer un ami     |
| `GET`   | `/api/friends/search?q=term` | Rechercher un utilisateur                 |

---

### 📂 Structure du Projet  

```
blog-personnel/
├── backend/
│   ├── app.py                # Point d'entrée Flask
│   ├── config.py             # Configuration (DB, JWT…)
│   ├── requirements.txt      # Dépendances Python
│   ├── seed.py               # Script pour peupler la BDD (optionnel)
│   ├── models/               # Modèles SQLAlchemy
│   │   ├── user.py
│   │   ├── article.py
│   │   └── friendship.py
│   └── routes/               # Routes/API
│       ├── auth.py
│       ├── articles.py
│       └── friends.py
│
└── frontend/
    ├── src/
    │   ├── components/       # Composants UI (Navbar, Avatar…)
    │   ├── pages/            # Pages (Login, Feed, Friends…)
    │   ├── services/          # api.js (appels Axios)
    │   └── context/          # AuthContext.jsx
    └── vite.config.js
```

---

**🚀 C’est prêt !**  
Connectez-vous, créez des articles, ajoutez des amis et partagez votre univers !