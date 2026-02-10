from datetime import datetime
from extensions import db


class StreamLink(db.Model):
    __tablename__ = 'stream_links'

    id = db.Column(db.Integer, primary_key=True)
    url = db.Column(db.String(500), nullable=False)
    platform = db.Column(db.String(50))
    quality = db.Column(db.String(20))
    language = db.Column(db.String(20))
    is_verified = db.Column(db.Boolean, default=False)
    votes = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)

    user_id = db.Column(db.Integer, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    room_id = db.Column(db.Integer, db.ForeignKey('rooms.id', ondelete='CASCADE'), nullable=False)

    def __repr__(self):
        return f'<StreamLink {self.id} {self.platform}>'
