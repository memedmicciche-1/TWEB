document.addEventListener('DOMContentLoaded', () => {
    const socket = io();
    let myName = localStorage.getItem('my_name') || "";
    let currentRoom = localStorage.getItem('room') || "";

    const messages = document.getElementById('messages');
    const messageInput = document.getElementById('messageInput');
    const messageButton = document.getElementById('messageButton');
    const formButton = document.getElementById("form-btn");
    const logoutButton = document.getElementById('logout');
    const welcomeMessage = document.getElementById('welcome');
    const formContainer = document.getElementById("form_container");
    const messageContainer = document.getElementById("message_container");
    const chatContainer = document.getElementById("chat_container");

    function addMessage(content, isOwnMessage) {
        const li = document.createElement('li');
        li.textContent = content;
        li.classList.add('message', isOwnMessage ? 'right' : 'left');
        messages.appendChild(li);
        messages.scrollTop = messages.scrollHeight;
    }

    function clearMessages() {
        while (messages.firstChild) {
            messages.removeChild(messages.firstChild);
        }
    }

    function resetWelcomeMessage() {
        welcomeMessage.innerHTML = "Welcome back!";
    }

    function logout() {
        localStorage.clear();
        formContainer.style.display = 'block';
        messageContainer.style.display = 'none';
        chatContainer.style.display = 'none';
        logoutButton.style.display = 'none';
        socket.emit('leave room', currentRoom, myName);
        currentRoom = "";
        clearMessages();
        resetWelcomeMessage();
    }

    messageButton.addEventListener('click', () => {
        if (messageInput.value.trim() !== '') {
            socket.emit('chat message', currentRoom, messageInput.value, myName);
            messageInput.value = '';
        }
    });

    formButton.addEventListener('click', (event) => {
        myName = document.getElementById("name").value;
        currentRoom = document.getElementById("room").value;
        formContainer.style.display = 'none';
        messageContainer.style.display = 'block';
        chatContainer.style.display = 'block';
        socket.emit('create or join conversation', currentRoom, myName);
        localStorage.setItem('my_name', myName);
        localStorage.setItem('room', currentRoom);
        welcomeMessage.innerHTML = "Room " + currentRoom;
        logoutButton.style.display = 'block';
        event.preventDefault();
    });

    logoutButton.addEventListener('click', () => {
        logout();
    });

    messageInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter' && messageInput.value.trim() !== '') {
            socket.emit('chat message', currentRoom, messageInput.value, myName);
            messageInput.value = '';
            event.preventDefault();
        }
    });

    socket.on('chat message', (msg, name) => {
        addMessage(`${name === myName ? 'Me' : name}: ${msg}`, name === myName);
    });

    socket.on('create or join conversation', (name) => {
        if (name !== myName) {
            addMessage(`${name} has joined the conversation`, false);
        }
    });

    // Esegui il logout al caricamento della pagina
    logout();

    if (myName) {
        document.getElementById('name').value = myName;
        formContainer.style.display = 'none';
        messageContainer.style.display = 'block';
        chatContainer.style.display = 'block';
        welcomeMessage.innerHTML = "Room " + currentRoom;
        logoutButton.style.display = 'block';
    } else {
        formContainer.style.display = 'block';
        messageContainer.style.display = 'none';
        chatContainer.style.display = 'none';
        logoutButton.style.display = 'none';
    }

    // Logout quando l'utente lascia la pagina
    window.addEventListener('beforeunload', logout);
});
