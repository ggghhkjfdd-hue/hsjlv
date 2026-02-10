// ═══════════════════════════════════════════════════════════════
// منصة مشاهدتي - أمثلة JavaScript لاستدعاء المسارات الجديدة
// ═══════════════════════════════════════════════════════════════

// الإعدادات
const roomCode = document.currentScript?.dataset.roomCode || 'ABC123';
const userId = document.currentScript?.dataset.userId || 1;

// ────────────────────────────────────────────────────────────
// 1️⃣ إضافة رابط جديد
// ────────────────────────────────────────────────────────────

function addStreamLink() {
    const url = document.getElementById('link-url').value.trim();
    const platform = document.getElementById('link-platform').value;
    const quality = document.getElementById('link-quality').value;
    const language = document.getElementById('link-language').value;
    
    // التحقق من البيانات
    if (!url) {
        alert('يرجى إدخال رابط صحيح');
        return;
    }
    
    // إرسال النموذج إلى الخادم
    const formData = new FormData();
    formData.append('url', url);
    formData.append('platform', platform);
    formData.append('quality', quality);
    formData.append('language', language);
    
    fetch(`/room/${roomCode}/add-link`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            // مسح النموذج
            document.getElementById('link-url').value = '';
            document.getElementById('link-platform').value = '';
            document.getElementById('link-quality').value = '';
            document.getElementById('link-language').value = '';
            
            // إظهار رسالة نجاح
            showNotification('تم إضافة الرابط بنجاح!', 'success');
        } else {
            showNotification('حدث خطأ في إضافة الرابط', 'error');
        }
    })
    .catch(error => {
        console.error('خطأ:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    });
}

// ────────────────────────────────────────────────────────────
// 2️⃣ التصويت على رابط
// ────────────────────────────────────────────────────────────

function voteOnLink(linkId, voteType) {
    // التحقق من قيمة التصويت
    if (voteType !== 1 && voteType !== -1) {
        console.error('قيمة التصويت يجب أن تكون 1 أو -1');
        return;
    }
    
    // إرسال التصويت
    fetch(`/room/${roomCode}/vote-link/${linkId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            vote: voteType
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // تحديث عدد الأصوات في الواجهة
            updateVoteCount(linkId, data.new_votes);
            
            // تحديث حالة الأزرار
            updateVoteButtons(linkId, voteType);
            
            showNotification('تم تسجيل تصويتك', 'success');
        } else {
            showNotification('فشل التصويت: ' + data.error, 'error');
        }
    })
    .catch(error => {
        console.error('خطأ في التصويت:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    });
}

// تحديث عدد الأصوات
function updateVoteCount(linkId, newVotes) {
    const voteCountEl = document.querySelector(`[data-link-id="${linkId}"] .vote-count`);
    if (voteCountEl) {
        voteCountEl.textContent = newVotes;
        
        // تأثير بصري
        voteCountEl.style.color = '#4CAF50';
        setTimeout(() => {
            voteCountEl.style.color = '#00adb5';
        }, 300);
    }
}

// تحديث حالة أزرار التصويت
function updateVoteButtons(linkId, voteType) {
    const linkEl = document.querySelector(`[data-link-id="${linkId}"]`);
    if (!linkEl) return;
    
    const upBtn = linkEl.querySelector('.upvote-btn');
    const downBtn = linkEl.querySelector('.downvote-btn');
    
    // إزالة الفئات السابقة
    upBtn.classList.remove('voted');
    downBtn.classList.remove('voted');
    
    // إضافة الفئة للزر المختار
    if (voteType === 1) {
        upBtn.classList.add('voted');
        upBtn.disabled = false;
        downBtn.disabled = false;
    } else if (voteType === -1) {
        downBtn.classList.add('voted');
        upBtn.disabled = false;
        downBtn.disabled = false;
    }
}

// ────────────────────────────────────────────────────────────
// 3️⃣ الإبلاغ عن رابط
// ────────────────────────────────────────────────────────────

function reportLink(linkId) {
    const reason = prompt('اشرح سبب الإبلاغ:');
    
    if (!reason) {
        return; // إذا ألغى المستخدم
    }
    
    fetch(`/room/${roomCode}/report-link/${linkId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            reason: reason
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'info');
        } else {
            showNotification('فشل الإبلاغ: ' + data.error, 'error');
        }
    })
    .catch(error => {
        console.error('خطأ في الإبلاغ:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    });
}

// ────────────────────────────────────────────────────────────
// 4️⃣ تعيين رابط رئيسي (للمشرف فقط)
// ────────────────────────────────────────────────────────────

function setMainLink(linkId) {
    // التحقق إذا كان المستخدم مشرف الغرفة
    if (!isHost) {
        showNotification('فقط مشرف الغرفة يمكنه تعيين الرابط الرئيسي', 'warning');
        return;
    }
    
    const confirmMsg = confirm('هل تريد تعيين هذا الرابط كرابط رئيسي للغرفة؟');
    
    if (!confirmMsg) {
        return;
    }
    
    fetch(`/room/${roomCode}/set-main-link/${linkId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            
            // تحديث الواجهة
            updateMainLinkUI(linkId);
        } else {
            showNotification('فشل التعيين: ' + data.error, 'error');
        }
    })
    .catch(error => {
        console.error('خطأ في تعيين الرابط الرئيسي:', error);
        showNotification('خطأ في الاتصال بالخادم', 'error');
    });
}

// تحديث واجهة الرابط الرئيسي
function updateMainLinkUI(linkId) {
    // إزالة الوسم الرئيسي من جميع الروابط
    document.querySelectorAll('.link-item .main-badge').forEach(badge => {
        badge.remove();
    });
    
    // إضافة الوسم الرئيسي للرابط الحالي
    const linkEl = document.querySelector(`[data-link-id="${linkId}"]`);
    if (linkEl) {
        const badge = document.createElement('span');
        badge.className = 'main-badge';
        badge.textContent = '📌 الرابط الرئيسي';
        linkEl.prepend(badge);
    }
}

// ────────────────────────────────────────────────────────────
// 🔔 دوال المساعدة
// ────────────────────────────────────────────────────────────

// عرض إشعار
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار بعد 3 ثواني
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// الحصول على اللون حسب نوع الإشعار
function getColor(type) {
    const colors = {
        'success': '#4CAF50',
        'error': '#f44336',
        'warning': '#ff9800',
        'info': '#2196F3'
    };
    return colors[type] || '#666';
}

// ────────────────────────────────────────────────────────────
// 📡 مستمعي Socket.IO
// ────────────────────────────────────────────────────────────

// استقبال رابط جديد من مستخدم آخر
if (typeof socket !== 'undefined') {
    socket.on('new_stream_link', (data) => {
        console.log('رابط جديد من مستخدم آخر:', data);
        // إضافة الرابط الجديد إلى الواجهة
        addLinkToUI(data);
    });
    
    // استقبال تحديث الأصوات
    socket.on('link_vote_update', (data) => {
        console.log('تحديث الأصوات:', data);
        updateVoteCount(data.link_id, data.new_votes);
    });
    
    // استقبال تغيير الرابط الرئيسي
    socket.on('main_link_changed', (data) => {
        console.log('تم تعيين رابط رئيسي جديد:', data);
        updateMainLinkUI(data.link_id);
        showNotification(`تم تعيين رابط رئيسي جديد من قبل ${data.changed_by}`, 'info');
    });
}

// ────────────────────────────────────────────────────────────
// 🎨 إضافة رابط جديد للواجهة
// ────────────────────────────────────────────────────────────

function addLinkToUI(link) {
    const linksList = document.getElementById('links-list');
    if (!linksList) return;
    
    const linkEl = document.createElement('div');
    linkEl.className = 'link-item';
    linkEl.setAttribute('data-link-id', link.id);
    
    const urlPreview = link.url.length > 40 
        ? link.url.substring(0, 40) + '...' 
        : link.url;
    
    linkEl.innerHTML = `
        <div class="link-info">
            <div class="link-platform">${link.platform || 'فيديو'}</div>
            <a href="${link.url}" target="_blank" class="link-url">${urlPreview}</a>
            <div class="link-meta">
                <span>${link.username}</span>
                ${link.quality ? `<span>${link.quality}</span>` : ''}
                ${link.language ? `<span>${link.language}</span>` : ''}
            </div>
        </div>
        <div class="link-actions">
            <button class="vote-btn upvote-btn" onclick="voteOnLink(${link.id}, 1)" title="تصويت إيجابي">
                👍
            </button>
            <div class="vote-count" id="votes-${link.id}">${link.votes || 0}</div>
            <button class="vote-btn downvote-btn" onclick="voteOnLink(${link.id}, -1)" title="تصويت سلبي">
                👎
            </button>
            <button class="action-btn" onclick="reportLink(${link.id})" title="الإبلاغ عن الرابط">
                🚩
            </button>
            ${isHost ? `
                <button class="action-btn" onclick="setMainLink(${link.id})" title="تعيين كرابط رئيسي">
                    📌
                </button>
            ` : ''}
        </div>
    `;
    
    // إضافة الرابط في المكان المناسب (حسب الأصوات)
    insertLinkInOrder(linksList, linkEl);
}

// إضافة الرابط بالترتيب الصحيح
function insertLinkInOrder(container, newLinkEl) {
    const newVotes = parseInt(newLinkEl.getAttribute('data-votes') || 0);
    const links = container.querySelectorAll('.link-item');
    
    for (let i = 0; i < links.length; i++) {
        const votes = parseInt(links[i].getAttribute('data-votes') || 0);
        if (newVotes > votes) {
            container.insertBefore(newLinkEl, links[i]);
            return;
        }
    }
    
    // إذا لم نجد موضع، أضف في النهاية
    container.appendChild(newLinkEl);
}

// ────────────────────────────────────────────────────────────
// ⌨️ معالجات الأحداث
// ────────────────────────────────────────────────────────────

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ تم تحميل صفحة روابط المشاهدة');
    
    // ربط أزرار النموذج
    const addBtn = document.getElementById('add-link-btn');
    if (addBtn) {
        addBtn.addEventListener('click', addStreamLink);
    }
    
    // ربط أزرار التصويت الموجودة
    document.querySelectorAll('.upvote-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const linkId = e.target.closest('.link-item').getAttribute('data-link-id');
            voteOnLink(parseInt(linkId), 1);
        });
    });
    
    document.querySelectorAll('.downvote-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const linkId = e.target.closest('.link-item').getAttribute('data-link-id');
            voteOnLink(parseInt(linkId), -1);
        });
    });
});

// ════════════════════════════════════════════════════════════════
// نهاية الملف
// ════════════════════════════════════════════════════════════════
