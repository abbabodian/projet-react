from app import create_app
from models import db
from models.user import User

app = create_app()

# Liste des utilisateurs 
fake_users = [
    {"full_name": "Alice Martin", "username": "alice", "password": "123456"},
    {"full_name": "Bob Dupont", "username": "bob", "password": "123456"},
    {"full_name": "Charlie Leroy", "username": "charlie", "password": "123456"},
    {"full_name": "Diana Moreau", "username": "diana", "password": "123456"},
    {"full_name": "Emma Bernard", "username": "emma", "password": "123456"},
    {"full_name": "Frank Petit", "username": "frank", "password": "123456"},
    {"full_name": "Grace Dubois", "username": "grace", "password": "123456"},
    {"full_name": "Hugo Lambert", "username": "hugo", "password": "123456"},
    {"full_name": "Inès Fontaine", "username": "ines", "password": "123456"},
    {"full_name": "Jules Rousseau", "username": "jules", "password": "123456"},
]

with app.app_context():
    count = 0
    for data in fake_users:
        # Vérifier si l'utilisateur existe déjà
        existing = User.query.filter_by(username=data["username"]).first()
        if not existing:
            user = User(
                full_name=data["full_name"],
                username=data["username"]
            )
            user.set_password(data["password"])
            db.session.add(user)
            count += 1
            print(f"✅ Utilisateur créé : {data['full_name']} (@{data['username']})")
        else:
            print(f"⏭️  Déjà existant : @{data['username']}")

    db.session.commit()
    print(f"\n🎉 {count} utilisateur(s) ajouté(s) avec succès !")
    print("📌 Mot de passe pour tous : 123456")