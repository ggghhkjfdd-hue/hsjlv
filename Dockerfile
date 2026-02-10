# استخدام صورة Python رسمية
FROM python:3.11-slim

# تعيين مجلد العمل
WORKDIR /app

# تثبيت المتطلبات النظام
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# نسخ ملف المتطلبات
COPY requirements.txt .

# تثبيت المتطلبات Python
RUN pip install --no-cache-dir -r requirements.txt

# نسخ كل الملفات
COPY . .

# إنشاء مجلد السجلات
RUN mkdir -p /var/log/mashhadati

# تعيين متغيرات البيئة الافتراضية
ENV FLASK_ENV=production
ENV PYTHONUNBUFFERED=1

# فتح المنفذ
EXPOSE 5000

# أمر التشغيل
CMD ["gunicorn", "--worker-class", "eventlet", "-w", "1", "--bind", "0.0.0.0:5000", "--access-logfile", "/var/log/mashhadati/access.log", "--error-logfile", "/var/log/mashhadati/error.log", "app:app"]
