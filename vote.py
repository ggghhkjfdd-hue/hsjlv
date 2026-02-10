from datetime import datetime
from extensions import db


class LinkVote(db.Model):
    __tablename__ = 'stream_link_votes'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    stream_link_id = db.Column(db.Integer, db.ForeignKey('stream_links.id', ondelete='CASCADE'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # relationships (use strings to avoid import loops)
    user = db.relationship('User', backref='votes')
    stream_link = db.relationship('StreamLink', backref='voters')

    __table_args__ = (
        db.UniqueConstraint('user_id', 'stream_link_id', name='unique_user_stream_vote'),
    )

    def __repr__(self):
        return f'<LinkVote user:{self.user_id} link:{self.stream_link_id}>'


# Backwards compatibility alias (some tests / code expect `StreamLinkVote`)
StreamLinkVote = LinkVote