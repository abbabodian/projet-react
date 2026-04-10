from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models import db
from models.user import User

auth_bp = Blueprint('auth', __name__)


# ==================== INSCRIPTION ====================
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    # Validation
    if not data.get('full_name') or not data.get('username') or not data.get('password'):
        return jsonify({'error': 'Tous les champs sont obligatoires'}), 400

    # Vérifier si le username existe déjà
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': "Ce nom d'utilisateur est déjà pris"}), 409

    # Créer l'utilisateur
    user = User(
        full_name=data['full_name'],
        username=data['username']
    )
    user.set_password(data['password'])

    db.session.add(user)
    db.session.commit()

    return jsonify({
        'message': 'Inscription réussie !',
        'user': user.to_dict()
    }), 201


# ==================== CONNEXION (VERSION DEBUG) ====================
@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    print(f"🔍 DEBUG LOGIN - Username: '{data.get('username')}'")  # Debug

    if not data.get('username') or not data.get('password'):
        return jsonify({'error': 'Username et mot de passe requis'}), 400

    user = User.query.filter_by(username=data['username']).first()
    
    if not user:
        print(f"❌ Utilisateur '{data['username']}' non trouvé")
        return jsonify({'error': 'Identifiants incorrects'}), 401
    
    print(f"✅ Utilisateur trouvé : {user.username}")
    print(f"   Mot de passe fourni : '{data['password']}'")
    print(f"   Vérification : {user.check_password(data['password'])}")
    
    if not user.check_password(data['password']):
        print("❌ Mot de passe incorrect")
        return jsonify({'error': 'Identifiants incorrects'}), 401

    access_token = create_access_token(identity=str(user.id))
    print("✅ Token JWT créé")

    return jsonify({
        'message': 'Connexion réussie !',
        'access_token': access_token,
        'user': user.to_dict()
    }), 200


# ==================== PROFIL ====================
@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    if not user:
        return jsonify({'error': 'Utilisateur non trouvé'}), 404

    return jsonify({'user': user.to_dict()}), 200