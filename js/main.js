/**
 * ملف JavaScript الرئيسي لمنصة مشاهدتي
 * يحتوي على دوال مساعدة وأحداث عامة
 */

// Socket.IO connection
let socket = null;

// Initialize Socket.IO connection
function initSocket() {
    if (!socket) {
        socket = io({
            transports: ['websocket', 'polling'],
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000
        });

        socket.on('connect', () => {
            console.log('✅ متصل بـ Socket.IO');
            showToast('تم الاتصال بالخادم', 'success');
        });

        socket.on('disconnect', () => {
            console.log('❌ انقطع الاتصال بـ Socket.IO');
            showToast('انقطع الاتصال بالخادم', 'warning');
        });

        socket.on('connect_error', (error) => {
            console.error('❌ خطأ في الاتصال:', error);
            showToast('خطأ في الاتصال بالخادم', 'error');
        });

        socket.on('reconnecting', (attemptNumber) => {
            console.log(`🔄 إعادة الاتصال... المحاولة ${attemptNumber}`);
        });
    }
    return socket;
}

// Form validation helper
function validateForm(formId, rules) {
    const form = document.getElementById(formId);
    if (!form) return true;

    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

    inputs.forEach(input => {
        input.classList.remove('error');
        
        if (!input.value.trim()) {
            input.classList.add('error');
            showToast(`حقل ${input.name || input.id} مطلوب`, 'error');
            isValid = false;
        }

        // Check email format
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('error');
                showToast('البريد الإلكتروني غير صالح', 'error');
                isValid = false;
            }
        }

        // Check password strength
        if (input.type === 'password' && input.value) {
            if (input.value.length < 6) {
                input.classList.add('error');
                showToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
                isValid = false;
            }
        }
    });

    return isValid;
}

// Room management functions
class RoomManager {
    constructor() {
        this.currentRoom = null;
        this.users = [];
        this.messages = [];
    }

    joinRoom(roomCode, username) {
        if (!socket) initSocket();
        
        this.currentRoom = roomCode;
        const joinData = {
            room_code: roomCode,
            username: username
        };

        socket.emit('join_room', joinData);
        
        // Store in session storage
        sessionStorage.setItem('currentRoom', roomCode);
        sessionStorage.setItem('roomUsername', username);
        
        console.log(`👤 ${username} انضم إلى غرفة ${roomCode}`);
        return joinData;
    }

    leaveRoom() {
        if (this.currentRoom && socket) {
            const username = sessionStorage.getItem('roomUsername') || 'مستخدم';
            socket.emit('leave_room', {
                room_code: this.currentRoom,
                username: username
            });
            
            console.log(`👤 ${username} غادر غرفة ${this.currentRoom}`);
            this.currentRoom = null;
            sessionStorage.removeItem('currentRoom');
            sessionStorage.removeItem('roomUsername');
        }
    }

    sendMessage(content) {
        if (!this.currentRoom || !socket) return false;

        const username = sessionStorage.getItem('roomUsername') || 'مستخدم';
        const messageData = {
            room_code: this.currentRoom,
            username: username,
            content: content
        };

        socket.emit('send_message', messageData);
        return true;
    }

    addStreamLink(url, platform, quality, language) {
        if (!this.currentRoom || !socket) return false;

        const user_id = sessionStorage.getItem('user_id');
        const username = sessionStorage.getItem('roomUsername') || 'مستخدم';
        
        const linkData = {
            room_code: this.currentRoom,
            user_id: user_id,
            username: username,
            url: url,
            platform: platform,
            quality: quality,
            language: language
        };

        socket.emit('add_stream_link', linkData);
        return true;
    }

    voteLink(linkId, voteType) {
        if (!this.currentRoom || !socket) return false;

        const user_id = sessionStorage.getItem('user_id');
        const voteData = {
            room_code: this.currentRoom,
            user_id: user_id,
            link_id: linkId,
            vote_type: voteType
        };

        socket.emit('vote_link', voteData);
        return true;
    }
}

// Create global room manager instance
window.roomManager = new RoomManager();

// Stream link management
class StreamLinkManager {
    constructor() {
        this.links = [];
        this.votes = {};
    }

    async fetchRoomLinks(roomCode) {
        try {
            showLoading();
            const response = await fetch(`/api/room/${roomCode}/links`);
            
            if (!response.ok) {
                throw new Error('فشل في جلب الروابط');
            }
            
            const data = await response.json();
            this.links = data.links || [];
            
            // Store votes in local object
            this.links.forEach(link => {
                if (link.user_vote !== 0) {
                    this.votes[link.id] = link.user_vote;
                }
            });
            
            return this.links;
        } catch (error) {
            console.error('❌ خطأ في جلب الروابط:', error);
            showToast('فشل في تحميل الروابط', 'error');
            return [];
        } finally {
            hideLoading();
        }
    }

    renderLinks(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Sort by votes (descending)
        const sortedLinks = [...this.links].sort((a, b) => b.votes - a.votes);

        if (sortedLinks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-video-slash"></i>
                    <h3>لا توجد روابط بعد</h3>
                    <p>كن أول من يشارك رابط مشاهدة!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = sortedLinks.map(link => this.createLinkCard(link)).join('');
    }

    createLinkCard(link) {
        const userVote = this.votes[link.id] || 0;
        
        return `
            <div class="link-card" data-link-id="${link.id}">
                <div class="link-header">
                    <div class="link-platform">
                        <i class="fas fa-${this.getPlatformIcon(link.platform)}"></i>
                        <span>${link.platform}</span>
                    </div>
                    <div class="link-meta">
                        <span class="badge quality-badge">${link.quality}</span>
                        <span class="badge language-badge">${link.language}</span>
                    </div>
                </div>
                
                <div class="link-url">
                    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="truncate">
                        ${this.truncateUrl(link.url)}
                    </a>
                </div>
                
                <div class="link-footer">
                    <div class="link-user">
                        <i class="fas fa-user"></i>
                        <span>${link.username}</span>
                    </div>
                    
                    <div class="link-actions">
                        <button class="btn-vote ${userVote === 1 ? 'voted-up' : ''}" 
                                onclick="roomManager.voteLink(${link.id}, 1)">
                            <i class="fas fa-thumbs-up"></i>
                            <span>${link.votes > 0 ? link.votes : ''}</span>
                        </button>
                        
                        <button class="btn-vote ${userVote === -1 ? 'voted-down' : ''}" 
                                onclick="roomManager.voteLink(${link.id}, -1)">
                            <i class="fas fa-thumbs-down"></i>
                        </button>
                        
                        <button class="btn-report" onclick="reportLink(${link.id})">
                            <i class="fas fa-flag"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    getPlatformIcon(platform) {
        const icons = {
            'YouTube': 'youtube',
            'Twitch': 'twitch',
            'Dailymotion': 'play-circle',
            'Vimeo': 'vimeo',
            'Facebook': 'facebook',
            'Twitter': 'twitter',
            'Instagram': 'instagram'
        };
        return icons[platform] || 'video';
    }

    truncateUrl(url, maxLength = 50) {
        if (url.length <= maxLength) return url;
        return url.substring(0, maxLength) + '...';
    }

    updateVote(linkId, newVotes) {
        const link = this.links.find(l => l.id === linkId);
        if (link) {
            link.votes = newVotes;
            
            // Update the displayed vote count
            const voteCountElement = document.querySelector(`[data-link-id="${linkId}"] .btn-vote span`);
            if (voteCountElement) {
                voteCountElement.textContent = newVotes > 0 ? newVotes : '';
            }
        }
    }
}

// Create global stream link manager
window.streamLinkManager = new StreamLinkManager();

// Chat management
class ChatManager {
    constructor() {
        this.messages = [];
        this.maxMessages = 100;
    }

    addMessage(message) {
        this.messages.push(message);
        
        // Keep only last maxMessages
        if (this.messages.length > this.maxMessages) {
            this.messages = this.messages.slice(-this.maxMessages);
        }
        
        this.renderMessages();
    }

    renderMessages(containerId = 'chat-messages') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = this.messages.map(msg => this.createMessageElement(msg)).join('');
        
        // Scroll to bottom
        setTimeout(() => {
            container.scrollTop = container.scrollHeight;
        }, 100);
    }

    createMessageElement(message) {
        const messageClass = message.type === 'system' ? 'system-message' : 'user-message';
        const usernameClass = message.username === sessionStorage.getItem('roomUsername') ? 'own-message' : '';
        
        return `
            <div class="message ${messageClass} ${usernameClass}">
                <div class="message-header">
                    <span class="message-username">${message.username}</span>
                    <span class="message-time">${message.timestamp}</span>
                </div>
                <div class="message-content">${this.escapeHtml(message.content)}</div>
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Create global chat manager
window.chatManager = new ChatManager();

// Event listeners for Socket.IO
function setupSocketListeners() {
    if (!socket) initSocket();

    // Chat messages
    socket.on('message', (data) => {
        window.chatManager.addMessage(data);
    });

    // New stream link
    socket.on('new_stream_link', (data) => {
        // Add to stream link manager
        const newLink = {
            id: data.id,
            url: data.url,
            platform: data.platform,
            quality: data.quality,
            language: data.language,
            votes: data.votes || 0,
            username: data.username
        };
        
        window.streamLinkManager.links.push(newLink);
        window.streamLinkManager.renderLinks('stream-links-container');
        
        // Show notification
        showToast(`${data.username} أضاف رابط جديد`, 'info');
    });

    // Vote updates
    socket.on('link_votes_updated', (data) => {
        window.streamLinkManager.updateVote(data.link_id, data.votes);
    });

    socket.on('link_vote_update', (data) => {
        window.streamLinkManager.updateVote(data.link_id, data.new_votes);
    });

    // Main link changed
    socket.on('main_link_changed', (data) => {
        showToast(`${data.changed_by} عيّن رابط رئيسي جديد`, 'info');
        
        // Update UI to show main link
        document.querySelectorAll('.main-link-badge').forEach(badge => badge.remove());
        
        const mainLinkElement = document.querySelector(`[data-link-id="${data.link_id}"]`);
        if (mainLinkElement) {
            const badge = document.createElement('span');
            badge.className = 'main-link-badge';
            badge.innerHTML = '<i class="fas fa-star"></i> رابط رئيسي';
            mainLinkElement.querySelector('.link-header').appendChild(badge);
        }
    });

    // Reactions
    socket.on('reaction', (data) => {
        // Show reaction animation
        this.showReaction(data.emoji, data.username);
    });

    // Video controls
    socket.on('video_control', (data) => {
        // Handle video play/pause/etc
        if (window.videoPlayer) {
            window.videoPlayer.handleControl(data.action);
        }
    });
}

// Reaction animation
function showReaction(emoji, username) {
    const reaction = document.createElement('div');
    reaction.className = 'reaction-animation';
    reaction.innerHTML = `
        <span class="reaction-emoji">${emoji}</span>
        <span class="reaction-user">${username}</span>
    `;
    
    document.body.appendChild(reaction);
    
    // Random position
    const x = Math.random() * (window.innerWidth - 100);
    reaction.style.left = `${x}px`;
    reaction.style.bottom = '100px';
    
    // Animate
    setTimeout(() => {
        reaction.style.opacity = '0';
        reaction.style.transform = 'translateY(-100px)';
        setTimeout(() => reaction.remove(), 1000);
    }, 100);
}

// Link reporting
async function reportLink(linkId) {
    const reason = prompt('الرجاء إدخال سبب الإبلاغ عن الرابط:');
    if (!reason || reason.trim() === '') return;

    try {
        const roomCode = sessionStorage.getItem('currentRoom');
        if (!roomCode) return;

        showLoading();
        const response = await fetch(`/room/${roomCode}/report-link/${linkId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ reason: reason.trim() })
        });

        const data = await response.json();
        
        if (data.success) {
            showToast('تم الإبلاغ عن الرابط', 'success');
        } else {
            showToast('فشل في الإبلاغ', 'error');
        }
    } catch (error) {
        console.error('❌ خطأ في الإبلاغ:', error);
        showToast('حدث خطأ أثناء الإبلاغ', 'error');
    } finally {
        hideLoading();
    }
}

// Copy to clipboard
function copyToClipboard(text, message = 'تم النسخ') {
    navigator.clipboard.writeText(text).then(() => {
        showToast(message, 'success');
    }).catch(err => {
        console.error('❌ فشل النسخ:', err);
        showToast('فشل النسخ', 'error');
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize socket if on room page
    if (window.location.pathname.includes('/room/')) {
        initSocket();
        setupSocketListeners();
        
        // Auto-join room if in session storage
        const savedRoom = sessionStorage.getItem('currentRoom');
        const savedUsername = sessionStorage.getItem('roomUsername');
        
        if (savedRoom && savedUsername) {
            window.roomManager.joinRoom(savedRoom, savedUsername);
        }
    }
    
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize form validations
    initializeForms();
    
    console.log('✅ منصة مشاهدتي جاهزة!');
});

// Tooltip initialization
function initializeTooltips() {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    
    tooltips.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = `${rect.left + rect.width / 2}px`;
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            
            this.tooltipElement = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltipElement) {
                this.tooltipElement.remove();
                this.tooltipElement = null;
            }
        });
    });
}

// Form initialization
function initializeForms() {
    // Auto-focus first input
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const firstInput = form.querySelector('input, textarea, select');
        if (firstInput) firstInput.focus();
    });
}

// Export utilities to global scope
window.showToast = showToast;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.copyToClipboard = copyToClipboard;
window.reportLink = reportLink;