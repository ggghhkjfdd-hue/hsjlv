from flask import Blueprint, render_template

room_bp = Blueprint('room', __name__, url_prefix='/room')


@room_bp.route('/<room_code>')
def view_room(room_code):
    return render_template('room/room.html')
