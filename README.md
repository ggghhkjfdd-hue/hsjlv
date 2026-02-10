# منصة مشاهدتي

مشروع Flask لبث روابط ومشاهدة جماعية.

الاجراءات الأساسية للتطوير:

- إنشاء بيئة افتراضية:

```bash
python -m venv .venv
.
# Windows PowerShell
.\.venv\Scripts\Activate.ps1

# أو on cmd
.\.venv\Scripts\activate.bat
```

- تثبيت المتطلبات:

```bash
pip install -r requirements.txt
```

- تشغيل الاختبارات:

```bash
pytest -q
```

- تنسيق الكود (black):

```bash
pip install black
black .
```

نصائح للترتيب:
- تم إضافة مجلد `src/` كحزمة توافقية (يحتوي على ملفات إعادة تصدير)، ويمكنك نقل الشيفرة فعلًا لاحقًا إذا رغبت.
- تم إضافة `.gitignore` و`pyproject.toml` (إن وجدت) لإعداد أدوات التنسيق.
# 🎉 مشاهدتي - منصة المشاهدة الجماعية العربية

منصة تفاعلية عربية أولى من نوعها تجمع مشجعي الرياضة لمشاهدة المباريات معاً أونلاين بطريقة قانونية وآمنة، مع أدوات تفاعلية تزيد من متعة المشاهدة.

## ✨ المميزات

- ✅ **دردشة حية متزامنة** - تحدث مع الأصدقاء أثناء المباراة
- ✅ **ردود فعل تفاعلية** (Reactions) - 🔥 ❤️ 😂 😲
- ✅ **مشغل فيديو YouTube محسّن** - متزامن لجميع المشاهدين
- ✅ **نظام غرف آمن** - غرف عامة وخاصة بحماية بكلمات المرور
- ✅ **مصادقة آمنة** - تشفير bcrypt لكلمات المرور
- ✅ **واجهة عربية جميلة** - تصميم حديث وسهل الاستخدام
- ✅ **قانوني 100%** - بدون انتهاك حقوق البث

## 🚀 بدء الاستخدام

### المتطلبات

- Python 3.10+
- pip (مدير الحزم)

### التثبيت والتشغيل

1. **انسخ المشروع:**
```bash
cd D:\kora\mashhadati
```

2. **فعّل البيئة الافتراضية (إن لم تكن مفعّلة):**
```powershell
# على Windows
.\venv\Scripts\Activate.ps1

# على Mac/Linux
source venv/bin/activate
```

3. **ثبّت الحزم:**
```bash
pip install -r requirements.txt
```

4. **شغّل الخادم:**
```bash
python app.py
```

5. **افتح المتصفح:**
```
http://localhost:5000
```

## 📋 خطوات الاستخدام

### 1. التسجيل
- اذهب إلى الصفحة الرئيسية
- انقر على "ابدأ مجاناً"
- أدخل اسم مستخدم، بريد إلكتروني، وكلمة مرور قوية

### 2. تسجيل الدخول
- أدخل بيانات حسابك
- سيتم نقلك إلى لوحة التحكم

### 3. إنشاء غرفة
- انقر على "إنشاء غرفة"
- أدخل اسم الغرفة وعنوان المباراة
- اختر ما إذا كانت عامة أو خاصة
- انقر "إنشاء الغرفة"

### 4. المشاهدة والتفاعل
- شارك كود الغرفة مع الأصدقاء
- اكتب الرسائل في الدردشة
- استخدم الردود الفعل التفاعلية (🔥 ❤️ 😂 😲)
- تمتع بمشاهدة جماعية متزامنة

## 📁 هيكل المشروع

```
mashhadati/
├── app.py                  # الملف الرئيسي للتطبيق
├── config.py               # الإعدادات
├── requirements.txt        # قائمة الحزم
├── site.db                 # قاعدة البيانات SQLite
│
├── static/
│   ├── css/
│   │   └── style.css       # الأنماط الأساسية
│   ├── js/
│   │   └── main.js         # سكريبتات العميل
│   └── images/             # الصور والرموز
│
└── templates/
    ├── index.html          # الصفحة الرئيسية
    ├── login.html          # صفحة تسجيل الدخول
    ├── register.html       # صفحة التسجيل
    ├── dashboard.html      # لوحة التحكم
    ├── room.html           # صفحة الغرفة
    └── create_room.html    # إنشاء غرفة جديدة
```

## 🔧 التكنولوجيا المستخدمة

- **Backend**: Flask 2.3.3 + Flask-SocketIO 5.3.4
- **Database**: SQLAlchemy + SQLite
- **Real-time**: Socket.IO
- **Frontend**: HTML5 + CSS3 + JavaScript (Vanilla)
- **Security**: werkzeug.security (bcrypt)
- **Styling**: CSS3 Gradients + Flexbox + Grid

## 🔒 الأمان

- ✅ تشفير كلمات المرور باستخدام bcrypt
- ✅ التحقق من صحة البيانات على الخادم والعميل
- ✅ CORS مفعّل (قابل للتخصيص)
- ✅ جلسات آمنة
- ✅ لا حفظ لكلمات المرور بنصها المباشر

## 📊 Models قاعدة البيانات

### User
```python
- id: Primary Key
- username: String (فريد)
- email: String (فريد)
- password: String (مشفر)
- created_at: DateTime
```

### Room
```python
- id: Primary Key
- name: String
- description: String
- room_code: String (فريد - 6 أحرف)
- match_title: String
- max_users: Integer
- is_private: Boolean
- password: String (مشفر - اختياري)
- creator_id: Foreign Key (User)
- created_at: DateTime
```

### Message
```python
- id: Primary Key
- content: Text
- username: String
- room_id: Foreign Key (Room)
- timestamp: DateTime
```

## 🎯 Socket.IO Events

### من العميل إلى الخادم:
- `join_room` - الانضمام إلى غرفة
- `send_message` - إرسال رسالة
- `leave_room` - مغادرة الغرفة
- `video_control` - التحكم بالفيديو (play/pause)
- `reaction` - إرسال رد فعل

### من الخادم إلى العميل:
- `message` - استقبال رسالة جديدة
- `video_control` - أمر تحكم بالفيديو
- `reaction` - رد فعل من مستخدم آخر

## 🌐 متطلبات الإنترنت

- لا توفر المنصة محتوى بث مباشر
- تدعم فقط مقاطع YouTube المشاركة بشكل قانوني
- يمكن للمستخدمين مشاركة شاشاتهم (Screen Share) عبر WebRTC

## ⚙️ الإعدادات

عدّل `config.py`:

```python
class Config:
    SECRET_KEY = 'your-secret-key-here'
    SQLALCHEMY_DATABASE_URI = 'sqlite:///site.db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
```

## 🚀 النشر (Deployment)

### على PythonAnywhere:

```bash
# رفع المشروع
git push pythonanywhere master

# في Web App:
- Python Version: 3.10
- Virtualenv: /home/username/myvenv
- WSGI: /home/username/mysite/wsgi.py
```

### على Heroku:

```bash
# إضافة Procfile:
web: gunicorn app:app

# نشر:
git push heroku main
```

### على DigitalOcean/AWS:

```bash
# استخدام Gunicorn + Nginx
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

## 📝 الملاحظات القانونية

- **هذا المشروع منصة تفاعل اجتماعي فقط**
- لا توفر أي محتوى بث مباشر أو مسجل
- يعتمد على مشاركات قانونية من قبل المستخدمين
- الامتثال الكامل لقوانين حقوق البث المحلية والدولية

## 🤝 المساهمة

نرحب بالمساهمات! يرجى:
1. Fork المشروع
2. إنشاء فرع للميزة الجديدة
3. Commit التغييرات
4. Push إلى الفرع
5. فتح Pull Request

## 📞 الدعم

- 📧 البريد الإلكتروني: support@mashhadati.com
- 🐦 تويتر: @mashhadati
- 💬 الدردشة: في التطبيق

## 📄 الترخيص

MIT License - انظر LICENSE للتفاصيل

---

**تم تطويره بـ ❤️ من قبل فريق مشاهدتي**

**الإصدار**: 1.0.0 | **التاريخ**: يناير 2026
