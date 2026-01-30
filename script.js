const sendBtn = document.getElementById("sendBtn");
const messagesDiv = document.getElementById("messages");

sendBtn.addEventListener("click", sendMessage);

function sendMessage() {
  const username = document.getElementById("username").value;
  const messageText = document.getElementById("messageInput").value;

  if (username === "" || messageText === "") return;

  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");

  messageDiv.innerHTML = `
    <div class="user">${username}</div>
    <div class="bubble">${messageText}</div>
  `;

  messagesDiv.appendChild(messageDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;

  document.getElementById("messageInput").value = "";
}
