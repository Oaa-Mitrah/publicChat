const socket = io({
    transports: ["polling"],
    upgrade: false,
    reconnection: true
});

socket.on("connect", function() {
    console.log("CONNECTED SUCCESSFULLY!");
    username.textContent = "Connected";
});

socket.on("connect_error", function(error) {
    console.log("CONNECTION ERROR:", error);
});
socket.on("connect", function() {
    console.log("Socket connected:", socket.id);
});

socket.on("connect_error", function(error) {
    console.error("Socket connection error:", error.message);
    username.textContent = "Connection failed";
});

socket.on("disconnect", function(reason) {
    console.log("Socket disconnected:", reason);
    username.textContent = "Reconnecting...";
});

const messages = document.getElementById("messages");
const username = document.getElementById("username");
const onlineCount = document.getElementById("online-count");

const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");


function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
}


// Random username received from server
socket.on("welcome", function(data) {
    username.textContent = data.username;
});


// Online users
socket.on("online_count", function(data) {
    onlineCount.textContent = data.count;
});


// Add system message
socket.on("system_message", function(data) {

    const div = document.createElement("div");

    div.className = "system-message";
    div.textContent = data.message;

    messages.appendChild(div);

    scrollToBottom();
});


// Receive chat message
socket.on("chat_message", function(data) {

    const box = document.createElement("div");
    box.className = "message";

    const name = document.createElement("div");
    name.className = "name";
    name.textContent = data.username;

    const text = document.createElement("div");
    text.className = "text";
    text.textContent = data.message;

    const time = document.createElement("div");
    time.className = "time";
    time.textContent = data.time;

    box.appendChild(name);
    box.appendChild(text);
    box.appendChild(time);

    messages.appendChild(box);

    scrollToBottom();
});


// Send message
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = input.value.trim();

    if (!message) {
        return;
    }

    socket.emit("send_message", {
        message: message
    });

    input.value = "";
    input.focus();
});


// Server errors
socket.on("error_message", function(data) {
    alert(data.message);
});


// Connection status
socket.on("connect_error", function() {
    username.textContent = "Connection failed";
});
