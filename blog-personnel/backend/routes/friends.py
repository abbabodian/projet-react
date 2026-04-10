from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db
from models.user import User
from models.friendship import Friendship
from sqlalchemy import or_, and_

friends_bp = Blueprint('friends', __name__)


# ==================== TOUS LES UTILISATEURS (pour ajouter) ====================
@friends_bp.route('/all-users', methods=['GET'])
@jwt_required()
def all_users():
    user_id = int(get_jwt_identity())

    # Tous les utilisateurs sauf moi
    users = User.query.filter(User.id != user_id).all()

    # Récupérer toutes mes relations
    my_friendships = Friendship.query.filter(
        or_(
            Friendship.sender_id == user_id,
            Friendship.receiver_id == user_id
        )
    ).all()

    # Créer un dictionnaire de statuts
    status_map = {}
    friendship_id_map = {}
    for f in my_friendships:
        other_id = f.receiver_id if f.sender_id == user_id else f.sender_id
        status_map[other_id] = f.status
        friendship_id_map[other_id] = f.id

    result = []
    for u in users:
        result.append({
            **u.to_dict(),
            'friendship_status': status_map.get(u.id, None),
            'friendship_id': friendship_id_map.get(u.id, None)
        })

    return jsonify({'users': result}), 200


# ==================== RECHERCHER DES UTILISATEURS ====================
@friends_bp.route('/search', methods=['GET'])
@jwt_required()
def search_users():
    user_id = int(get_jwt_identity())
    query = request.args.get('q', '')

    # Si pas de recherche, renvoyer tous les utilisateurs
    if len(query) < 1:
        users = User.query.filter(User.id != user_id).all()
    else:
        users = User.query.filter(
            User.username.ilike(f'%{query}%'),
            User.id != user_id
        ).limit(20).all()

    # Récupérer toutes mes relations
    my_friendships = Friendship.query.filter(
        or_(
            Friendship.sender_id == user_id,
            Friendship.receiver_id == user_id
        )
    ).all()

    status_map = {}
    friendship_id_map = {}
    for f in my_friendships:
        other_id = f.receiver_id if f.sender_id == user_id else f.sender_id
        status_map[other_id] = f.status
        friendship_id_map[other_id] = f.id

    result = []
    for u in users:
        result.append({
            **u.to_dict(),
            'friendship_status': status_map.get(u.id, None),
            'friendship_id': friendship_id_map.get(u.id, None)
        })

    return jsonify({'users': result}), 200


# ==================== AJOUTER DIRECTEMENT (sans demande) ====================
@friends_bp.route('/add-direct/<int:friend_id>', methods=['POST'])
@jwt_required()
def add_direct(friend_id):
    user_id = int(get_jwt_identity())

    if user_id == friend_id:
        return jsonify({'error': 'Impossible de vous ajouter vous-même'}), 400

    friend = User.query.get(friend_id)
    if not friend:
        return jsonify({'error': 'Utilisateur non trouvé'}), 404

    # Vérifier si une relation existe déjà
    existing = Friendship.query.filter(
        or_(
            and_(Friendship.sender_id == user_id,
                 Friendship.receiver_id == friend_id),
            and_(Friendship.sender_id == friend_id,
                 Friendship.receiver_id == user_id)
        )
    ).first()

    if existing:
        if existing.status == 'blocked':
            return jsonify({'error': 'Action impossible'}), 403
        if existing.status == 'accepted':
            return jsonify({'error': 'Déjà amis !'}), 409
        if existing.status == 'pending':
            # Accepter automatiquement
            existing.status = 'accepted'
            db.session.commit()
            return jsonify({
                'message': f'Vous êtes maintenant ami avec {friend.full_name} !',
                'friendship': existing.to_dict()
            }), 200

    # Créer directement en "accepted"
    friendship = Friendship(
        sender_id=user_id,
        receiver_id=friend_id,
        status='accepted'
    )

    db.session.add(friendship)
    db.session.commit()

    return jsonify({
        'message': f'✅ {friend.full_name} ajouté comme ami !',
        'friendship': friendship.to_dict()
    }), 201


# ==================== ENVOYER UNE DEMANDE D'AMI ====================
@friends_bp.route('/request/<int:receiver_id>', methods=['POST'])
@jwt_required()
def send_request(receiver_id):
    sender_id = int(get_jwt_identity())

    if sender_id == receiver_id:
        return jsonify({'error': 'Impossible de vous ajouter vous-même'}), 400

    receiver = User.query.get(receiver_id)
    if not receiver:
        return jsonify({'error': 'Utilisateur non trouvé'}), 404

    existing = Friendship.query.filter(
        or_(
            and_(Friendship.sender_id == sender_id,
                 Friendship.receiver_id == receiver_id),
            and_(Friendship.sender_id == receiver_id,
                 Friendship.receiver_id == sender_id)
        )
    ).first()

    if existing:
        if existing.status == 'blocked':
            return jsonify({'error': 'Action impossible'}), 403
        return jsonify({'error': 'Une relation existe déjà'}), 409

    friendship = Friendship(
        sender_id=sender_id,
        receiver_id=receiver_id,
        status='pending'
    )

    db.session.add(friendship)
    db.session.commit()

    return jsonify({
        'message': 'Demande envoyée !',
        'friendship': friendship.to_dict()
    }), 201


# ==================== DEMANDES REÇUES ====================
@friends_bp.route('/requests', methods=['GET'])
@jwt_required()
def get_requests():
    user_id = int(get_jwt_identity())

    pending = Friendship.query.filter_by(
        receiver_id=user_id,
        status='pending'
    ).all()

    return jsonify({
        'requests': [f.to_dict() for f in pending]
    }), 200


# ==================== ACCEPTER UNE DEMANDE ====================
@friends_bp.route('/accept/<int:friendship_id>', methods=['PUT'])
@jwt_required()
def accept_request(friendship_id):
    user_id = int(get_jwt_identity())

    friendship = Friendship.query.get(friendship_id)

    if not friendship:
        return jsonify({'error': 'Demande non trouvée'}), 404

    if friendship.receiver_id != user_id:
        return jsonify({'error': 'Non autorisé'}), 403

    friendship.status = 'accepted'
    db.session.commit()

    return jsonify({
        'message': 'Demande acceptée !',
        'friendship': friendship.to_dict()
    }), 200


# ==================== REFUSER UNE DEMANDE ====================
@friends_bp.route('/reject/<int:friendship_id>', methods=['DELETE'])
@jwt_required()
def reject_request(friendship_id):
    user_id = int(get_jwt_identity())

    friendship = Friendship.query.get(friendship_id)

    if not friendship:
        return jsonify({'error': 'Demande non trouvée'}), 404

    if friendship.receiver_id != user_id and friendship.sender_id != user_id:
        return jsonify({'error': 'Non autorisé'}), 403

    db.session.delete(friendship)
    db.session.commit()

    return jsonify({'message': 'Demande refusée / Ami supprimé'}), 200


# ==================== LISTE DES AMIS ====================
@friends_bp.route('/', methods=['GET'])
@jwt_required()
def get_friends():
    user_id = int(get_jwt_identity())

    friendships = Friendship.query.filter(
        and_(
            or_(
                Friendship.sender_id == user_id,
                Friendship.receiver_id == user_id
            ),
            Friendship.status == 'accepted'
        )
    ).all()

    friends = []
    for f in friendships:
        if f.sender_id == user_id:
            friends.append({
                'friendship_id': f.id,
                'friend': f.receiver.to_dict()
            })
        else:
            friends.append({
                'friendship_id': f.id,
                'friend': f.sender.to_dict()
            })

    return jsonify({'friends': friends}), 200


# ==================== SUPPRIMER UN AMI ====================
@friends_bp.route('/<int:friendship_id>', methods=['DELETE'])
@jwt_required()
def remove_friend(friendship_id):
    user_id = int(get_jwt_identity())

    friendship = Friendship.query.get(friendship_id)

    if not friendship:
        return jsonify({'error': 'Relation non trouvée'}), 404

    if friendship.sender_id != user_id and friendship.receiver_id != user_id:
        return jsonify({'error': 'Non autorisé'}), 403

    db.session.delete(friendship)
    db.session.commit()

    return jsonify({'message': 'Ami supprimé !'}), 200


# ==================== BLOQUER UN UTILISATEUR ====================
@friends_bp.route('/block/<int:target_user_id>', methods=['PUT'])
@jwt_required()
def block_user(target_user_id):
    user_id = int(get_jwt_identity())

    friendship = Friendship.query.filter(
        or_(
            and_(Friendship.sender_id == user_id,
                 Friendship.receiver_id == target_user_id),
            and_(Friendship.sender_id == target_user_id,
                 Friendship.receiver_id == user_id)
        )
    ).first()

    if friendship:
        friendship.sender_id = user_id
        friendship.receiver_id = target_user_id
        friendship.status = 'blocked'
    else:
        friendship = Friendship(
            sender_id=user_id,
            receiver_id=target_user_id,
            status='blocked'
        )
        db.session.add(friendship)

    db.session.commit()

    return jsonify({'message': 'Utilisateur bloqué !'}), 200