from app import app, db

with app.app_context():
    db.create_all()
    print('\u2705 تم إنشاء قاعدة البيانات!')
