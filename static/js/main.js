var ws = null;
var currentClientId = null;
var reconnectAttempts = 0;

async function loadHistory() {
    try {
        const response = await fetch('/messages');
        const messages = await response.json();
        var messagesDiv = document.getElementById('messages');
        messagesDiv.innerHTML = ''; // Clear current
        messages.forEach(msg => {
            appendMessage(msg.sender, msg.content, msg.timestamp);
        });
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    } catch (err) {
        console.error("Failed to load history:", err);
    }
}

function appendMessage(sender, content, timestamp) {
    var messages = document.getElementById('messages');
    var messageEl = document.createElement('div');
    messageEl.className = 'message';
    
    if (sender === 'System') {
        messageEl.classList.add('system-msg');
        messageEl.textContent = content;
    } else {
        if (sender === currentClientId) {
            messageEl.classList.add('mine');
        }
        var timeStr = timestamp ? new Date(timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        messageEl.innerHTML = `
            <div class="sender-info">
                <span class="sender">${sender}</span>
                <span class="time">${timeStr}</span>
            </div>
            <div class="content">${content}</div>
        `;
    }
    
    messages.appendChild(messageEl);
    messages.scrollTop = messages.scrollHeight;
}

function setStatus(connected) {
    const text = document.getElementById('statusText');
    if(connected) {
        text.textContent = 'Connected';
        text.style.color = '#10b981';
    } else {
        text.textContent = 'Disconnected';
        text.style.color = '#ef4444';
    }
}

function connect(event) {
    if (event) event.preventDefault();
    if (!currentClientId) {
        currentClientId = document.getElementById("clientId").value;
    }
    
    if(ws) ws.close();
    
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${protocol}//${location.host}/ws/chat/${currentClientId}`);
    
    ws.onopen = function() {
        setStatus(true);
        reconnectAttempts = 0;
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("chatArea").style.display = "flex";
        loadHistory(); // Reload history on reconnect
    }

    ws.onmessage = function(event) {
        var data = JSON.parse(event.data);
        appendMessage(data.sender, data.content, data.timestamp);
    };

    ws.onclose = function() {
        setStatus(false);
        if (document.getElementById("loginSection").style.display === "none") {
            if (reconnectAttempts < 5) {
                setTimeout(() => {
                    reconnectAttempts++;
                    connect();
                }, 2000);
            }
        }
    };
}

function sendMessage(event) {
    event.preventDefault();
    var input = document.getElementById("messageText");
    if (input.value.trim() !== '') {
        ws.send(input.value);
        input.value = '';
    }
    input.focus();
}
