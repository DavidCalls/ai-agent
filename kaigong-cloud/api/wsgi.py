"""WSGI entry point. Start with api/ as the application directory."""

import os

from server import Cloud

os.umask(0o077)
application = Cloud()
