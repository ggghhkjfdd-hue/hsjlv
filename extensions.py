import os
from flask_sqlalchemy import SQLAlchemy
from flask_socketio import SocketIO
from flask_caching import Cache
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

# instantiate extensions without binding to app
db = SQLAlchemy()
socketio = SocketIO()

# Cache configuration (Redis)
cache = Cache(config={
    'CACHE_TYPE': os.environ.get('CACHE_TYPE', 'simple'),
    'CACHE_REDIS_URL': os.environ.get('REDIS_URL', 'redis://localhost:6379/0'),
    'CACHE_DEFAULT_TIMEOUT': int(os.environ.get('CACHE_DEFAULT_TIMEOUT', 300))
})

# Rate limiter
_default_rate = os.environ.get('RATELIMIT_DEFAULT', '100 per hour')

# Determine rate limiter storage:
# Priority: RATELIMIT_STORAGE_URL (explicit) ->
# If FLASK_ENV is development/testing -> memory:// (safe default) ->
# else REDIS_URL or default redis://localhost:6379/1
_ratelimit_storage = os.environ.get('RATELIMIT_STORAGE_URL')
if not _ratelimit_storage:
    flask_env = os.environ.get('FLASK_ENV', 'development').lower()
    if flask_env in ('development', 'testing'):
        _ratelimit_storage = 'memory://'
    else:
        _ratelimit_storage = os.environ.get('REDIS_URL', 'redis://localhost:6379/1')

limiter = Limiter(
    key_func=get_remote_address,
    default_limits=[_default_rate],
    storage_uri=_ratelimit_storage
)
