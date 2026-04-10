from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config
from models import db
from routes.auth import auth_bp
from routes.articles import articles_bp
from routes.friends import friends_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Initialisation extensions
    db.init_app(app)
    CORS(app, origins=["http://localhost:5173"])
    JWTManager(app)


    # Enregistrement des blueprints (routes)
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(articles_bp, url_prefix='/api/articles')
    app.register_blueprint(friends_bp, url_prefix='/api/friends')

    # ✅ AJOUTE CETTE ROUTE ICI
    @app.route('/')
    def home():
        return jsonify({
            'message': 'API Blog Personnel fonctionne !',
            'routes': {
                'auth': '/api/auth (register, login, me)',
                'articles': '/api/articles (CRUD)',
                'friends': '/api/friends (search, request, accept...)'
            }
        })

    # Créer les tables au premier lancement
    with app.app_context():
        db.create_all()
        print("✅ Tables créées dans PostgreSQL !")

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)