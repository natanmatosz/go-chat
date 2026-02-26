const BASE_URL = "http://localhost";
const messageForm = document.querySelector(".message-input-area");

messageForm.addEventListener('submit', e => {
    e.preventDefault();

    const data = new FormData(messageForm);
    const message = data.get('message');
    sendMessage(message);
    renderSentMessage(message);
});

const ws = new WebSocket(`${BASE_URL}/ws`);

ws.addEventListener('message', e => {
    const frame = JSON.parse(e.data);

    switch (frame.type) {
        case 'message':
            renderReceivedMessage(frame.data.content);
            break;
    }
});

function sendMessage(message) {
    const frame = {
        type: 'message',
        data: {
            content: message
        }
    };

    ws.send(JSON.stringify(frame));
}

function renderReceivedMessage(message) {
    renderMessage(message, false);
}

function renderSentMessage(message) {
    renderMessage(message, true);
}

function renderMessage(message, isOwnMessage) {
    if (!message) {
        return;
    }

    const chatElement = document.querySelector('.chat');

    const elementMessage = (isOwnMessage) ? `(You): ${message}` : `(Received): ${message}`;
    const messageElement = document.createElement('li');
    const messageContentArea = document.createElement('div');
    const messageContent = document.createElement('p');

    messageContentArea.classList.add("container-message-area");
    messageContent.classList.add('message-content');

    messageContent.innerHTML = elementMessage;

    if (isOwnMessage) {
        messageElement.classList.add('own-message');
    }

    messageElement.classList.add('message');
    messageContentArea.appendChild(messageContent);
    messageElement.appendChild(messageContentArea);
    
    chatElement.appendChild(messageElement);
}
