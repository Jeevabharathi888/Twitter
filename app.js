console.log("app.js loaded");

document.addEventListener("DOMContentLoaded", () => {

    const BASE = "http://localhost:8080";

    const userInput = document.getElementById("user");
    const textInput = document.getElementById("text");
    const sendBtn = document.getElementById("sendBtn");
    const reloadBtn = document.getElementById("reloadBtn");
    const chatBox = document.getElementById("chat");

    let lastMessageCount = 0;

    sendBtn.addEventListener("click", sendMessage);
    reloadBtn.addEventListener("click", loadMessages);

    function sendMessage() {
        const username = userInput.value.trim();
        const message = textInput.value.trim();

        if (!username || !message) {
            alert("Fill both fields");
            return;
        }

        fetch(`${BASE}/send`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userName: username,
                sentMessage: message
            })
        })
        .then(res => {
            if (!res.ok) throw new Error("POST failed");
            textInput.value = "";
        })
        .catch(err => {
            console.error(err);
            alert("Message not sent");
        });
    }

    function loadMessages() {
        fetch(`${BASE}/messages`)
            .then(res => res.json())
            .then(data => {

                // nothing new → stop
                if (data.length <= lastMessageCount) return;

                const newMessages = data.slice(lastMessageCount);

                newMessages.forEach(m => {
                    chatBox.innerHTML += `
                        <div class="msg">
                            <b>${m.userName}</b><br>
                            ${m.sentMessage}<br>
                            <span class="time">${formatTime(m.timeAgoSeconds)}</span>

                        </div>
                    `;
                });

                lastMessageCount = data.length;
                chatBox.scrollTop = chatBox.scrollHeight;
            })
            .catch(err => {
                console.error(err);
                alert("Failed to load messages");
            });
    }
    function formatTime(seconds) {
    if (seconds < 60) {
        return `${seconds} sec ago`;
    }

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return `${minutes} min ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        return `${hours} hr ago`;
    }

    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? "s" : ""} ago`;
}


    // load once on page open
    loadMessages();
});
