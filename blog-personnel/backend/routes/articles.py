from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db
from models.article import Article
from models.user import User
from models.friendship import Friendship
from sqlalchemy import or_, and_

articles_bp = Blueprint('articles', __name__)


# ==================== DASHBOARD (mes articles + ceux de mes amis publics) ====================
@articles_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def dashboard():
    user_id = int(get_jwt_identity())

    # 1) Mes propres articles (tous)
    my_articles = Article.query.filter_by(user_id=user_id).all()

    # 2) Trouver mes amis acceptés
    friendships = Friendship.query.filter(
        and_(
            or_(
                Friendship.sender_id == user_id,
                Friendship.receiver_id == user_id
            ),
            Friendship.status == 'accepted'
        )
    ).all()

    friend_ids = []
    for f in friendships:
        if f.sender_id == user_id:
            friend_ids.append(f.receiver_id)
        else:
            friend_ids.append(f.sender_id)

    # 3) Retirer les utilisateurs qui m'ont bloqué
    blocked_by = Friendship.query.filter(
        and_(
            Friendship.receiver_id == user_id,
            Friendship.status == 'blocked'
        )
    ).all()
    blocked_by_ids = [b.sender_id for b in blocked_by]

    # Retirer aussi ceux que j'ai bloqués
    i_blocked = Friendship.query.filter(
        and_(
            Friendship.sender_id == user_id,
            Friendship.status == 'blocked'
        )
    ).all()
    i_blocked_ids = [b.receiver_id for b in i_blocked]

    excluded_ids = set(blocked_by_ids + i_blocked_ids)
    visible_friend_ids = [fid for fid in friend_ids if fid not in excluded_ids]

    # 4) Articles publics des amis
    friend_articles = []
    if visible_friend_ids:
        friend_articles = Article.query.filter(
            Article.user_id.in_(visible_friend_ids),
            Article.is_public == True
        ).all()

    all_articles = my_articles + friend_articles
    # Trier par date décroissante
    all_articles.sort(key=lambda a: a.created_at, reverse=True)

    return jsonify({
        'articles': [a.to_dict() for a in all_articles]
    }), 200


# ==================== MES ARTICLES ====================
@articles_bp.route('/mine', methods=['GET'])
@jwt_required()
def my_articles():
    user_id = int(get_jwt_identity())
    articles = Article.query.filter_by(user_id=user_id)\
        .order_by(Article.created_at.desc()).all()

    return jsonify({
        'articles': [a.to_dict() for a in articles]
    }), 200


# ==================== CRÉER UN ARTICLE ====================
@articles_bp.route('/', methods=['POST'])
@jwt_required()
def create_article():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    if not data.get('title') or not data.get('content'):
        return jsonify({'error': 'Titre et contenu obligatoires'}), 400

    article = Article(
        title=data['title'],
        content=data['content'],
        is_public=data.get('is_public', True),
        allow_comments=data.get('allow_comments', True),
        user_id=user_id
    )

    db.session.add(article)
    db.session.commit()

    return jsonify({
        'message': 'Article créé avec succès !',
        'article': article.to_dict()
    }), 201


# ==================== VOIR UN ARTICLE ====================
@articles_bp.route('/<int:article_id>', methods=['GET'])
@jwt_required()
def get_article(article_id):
    user_id = int(get_jwt_identity())
    article = Article.query.get(article_id)

    if not article:
        return jsonify({'error': 'Article non trouvé'}), 404

    # Vérifier les permissions
    if article.user_id != user_id and not article.is_public:
        return jsonify({'error': 'Accès refusé'}), 403

    return jsonify({'article': article.to_dict()}), 200


# ==================== MODIFIER UN ARTICLE ====================
@articles_bp.route('/<int:article_id>', methods=['PUT'])
@jwt_required()
def update_article(article_id):
    user_id = int(get_jwt_identity())
    article = Article.query.get(article_id)

    if not article:
        return jsonify({'error': 'Article non trouvé'}), 404

    if article.user_id != user_id:
        return jsonify({'error': 'Non autorisé'}), 403

    data = request.get_json()
    article.title = data.get('title', article.title)
    article.content = data.get('content', article.content)
    article.is_public = data.get('is_public', article.is_public)
    article.allow_comments = data.get('allow_comments', article.allow_comments)

    db.session.commit()

    return jsonify({
        'message': 'Article modifié !',
        'article': article.to_dict()
    }), 200


# ==================== SUPPRIMER UN ARTICLE ====================
@articles_bp.route('/<int:article_id>', methods=['DELETE'])
@jwt_required()
def delete_article(article_id):
    user_id = int(get_jwt_identity())
    article = Article.query.get(article_id)

    if not article:
        return jsonify({'error': 'Article non trouvé'}), 404

    if article.user_id != user_id:
        return jsonify({'error': 'Non autorisé'}), 403

    db.session.delete(article)
    db.session.commit()

    return jsonify({'message': 'Article supprimé !'}), 200