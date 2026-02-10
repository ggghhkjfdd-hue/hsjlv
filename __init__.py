"""حزمة `src` توافقية — تعيد التصدير من جذور المشروع.
الملفات هنا تسمح بالوصول إلى الحزمة عبر `src.` دون كسر المسارات الحالية.
"""

from pkgutil import extend_path
__path__ = extend_path(__path__, __name__)
