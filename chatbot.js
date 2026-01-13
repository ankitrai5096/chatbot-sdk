(function () {

  const config = window.VetChatbotConfig || {};


  const sessionId =
    localStorage.getItem("vet_session_id") ||
    crypto.randomUUID();

  localStorage.setItem("vet_session_id", sessionId);


  const button = document.createElement("div");
  button.innerText = "Vet Chat";
  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #4caf50;
    color: white;
    padding: 12px 16px;
    border-radius: 24px;
    cursor: pointer;
    z-index: 9999;
  `;

  document.body.appendChild(button);


  const iframe = document.createElement("iframe");
  iframe.src = "https://chatbot-frontend-jet-beta.vercel.app";
  iframe.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    width: 360px;
    height: 520px;
    border: none;
    border-radius: 12px;
    display: none;
    z-index: 9999;
  `;

  document.body.appendChild(iframe);


  let isOpen = false;
  button.onclick = () => {
    isOpen = !isOpen;
    iframe.style.display = isOpen ? "block" : "none";
  };


  iframe.onload = () => {
    iframe.contentWindow.postMessage(
      {
        type: "INIT_VET_CHAT",
        payload: {
          sessionId,
          context: config,
        },
      },
      "*"
    );
  };
})();
