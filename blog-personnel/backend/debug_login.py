from app import create_app
from models import db
from models.user import User
from flask_jwt_extended import create_access_token

app = create_app()

print("🔍 DEBUG LOGIN & RESET")
print("=" * 50)

with app.app_context():
    # 1. Lister tous les utilisateurs
    users = User.query.all()
    print(f"\n👥 {len(users)} utilisateurs trouvés :")
    for u in users:
        print(f"  • {u.username} ({u.full_name}) - ID: {u.id}")

    # 2. Tester un login spécifique (alice)
    alice = User.query.filter_by(username="alice").first()
    if alice:
        print(f"\n🔑 Test Alice :")
        print(f"  Username trouvé : {alice.username}")
        print(f"  Password hash   : {alice.password_hash[:20]}...")
        print(f"  Test password '123456' : {alice.check_password('123456')}")
        
        # Forcer créer un nouveau token
        token = create_access_token(identity=str(alice.id))
        print(f"  Nouveau token JWT créé ✅")
    else:
        print("\n❌ Alice non trouvé !")

    # 3. Réinitialiser TOUS les mots de passe + créer un utilisateur test
    print(f"\n🔄 REINITIALISATION TOTALE...")
    for u in users:
        u.set_password("123456")
        print(f"  ✅ {u.username} → reset à '123456'")

    # Créer un utilisateur test s'il n'existe pas
    test_user = User.query.filter_by(username="testuser").first()
    if not test_user:
        test_user = User(
            full_name="Test User",
            username="testuser"
        )
        test_user.set_password("123456")
        db.session.add(test_user)
        print("\n  ✅ UTILISATEUR TEST CRÉÉ : testuser / 123456")
    
    db.session.commit()
    print("\n🎉 BASE DE DONNÉES NETTOYÉE !")
    print("\n📌 Comptes disponibles :")
    print("  • testuser / 123456")
    print("  • alice / 123456")
    print("  • bob / 123456")
    print("  • Tous les autres avec 123456")