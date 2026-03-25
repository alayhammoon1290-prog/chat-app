// ربط العناصر
const messagesContainer = document.getElementById('chat-messages');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const imageBtn = document.getElementById('image-btn');
const audioBtn = document.getElementById('audio-btn');
const imageInput = document.getElementById('image-input');
const audioInput = document.getElementById('audio-input');

// اسم المستخدم العشوائي
const username = 'مستخدم_' + Math.floor(Math.random() * 1000);

// تحميل الرسائل المحفوظة
let messages = JSON.parse(localStorage.getItem('chat_messages') || '[]');

// عرض الرسائل عند التحميل
displayMessages();

// إرسال رسالة
function sendMessage(type, content) {
    const message = {
        id: Date.now(),
        username: username,
        type: type,
        content: content,
        time: new Date().toLocaleTimeString('ar-EG', {hour: '2-digit', minute:'2-digit'})
    };
    
    messages.push(message);
    localStorage.setItem('chat_messages', JSON.stringify(messages));
    displayMessages();
}

// عرض جميع الرسائل
function displayMessages() {
    messagesContainer.innerHTML = '';
    
    if (messages.length === 0) {
        messagesContainer.innerHTML = '<div class="welcome-message">👋 مرحباً! أرسل رسالة، صورة، أو صوت</div>';
        return;
    }
    
    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.username === username ? 'sent' : 'received'}`;
        
        let contentHtml = '';
        
        if (msg.type === 'text') {
            contentHtml = `<div class="message-content">${escapeHtml(msg.content)}</div>`;
        } else if (msg.type === 'image') {
            contentHtml = `<div class="message-content"><img src="${msg.content}" class="message-image" onclick="window.open('${msg.content}','_blank')"></div>`;
        } else if (msg.type === 'audio') {
            contentHtml = `<div class="message-content"><audio controls src="${msg.content}" class="message-audio"></audio></div>`;
        }
        
        messageDiv.innerHTML = `
            ${contentHtml}
            <div class="message-time">${msg.username} • ${msg.time}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
    });
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// إرسال رسالة نصية
sendBtn.addEventListener('click', () => {
    const text = messageInput.value.trim();
    if (text) {
        sendMessage('text', text);
        messageInput.value = '';
    }
});

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendBtn.click();
    }
});

// إرسال صورة
imageBtn.addEventListener('click', () => {
    imageInput.click();
});

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
            sendMessage('image', event.target.result);
        };
        reader.readAsDataURL(file);
    }
    imageInput.value = '';
});

// إرسال صوت
audioBtn.addEventListener('click', () => {
    audioInput.click();
});

audioInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('audio/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
            sendMessage('audio', event.target.result);
        };
        reader.readAsDataURL(file);
    }
    audioInput.value = '';
});

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}