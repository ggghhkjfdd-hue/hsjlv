"""Compatibility wrapper: re-export from top-level `app` module.
This keeps existing imports working while providing a `src.` package.
"""

from app import *  # noqa: F401,F403
