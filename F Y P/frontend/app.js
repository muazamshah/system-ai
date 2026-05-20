const sendBtn = document.getElementById('sendBtn');
const chatInput = document.getElementById('chatInput');
const chatArea = document.getElementById('chatArea');
const heroScreen = document.getElementById('heroScreen');
const voiceBtn = document.getElementById('voiceBtn');

let messages = [];

if (sendBtn) sendBtn.addEventListener('click', sendMessage);

if (chatInput) {
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
}

if (voiceBtn) {
  voiceBtn.addEventListener('click', () => {
    // placeholder: future voice functionality
    chatInput && (chatInput.placeholder = 'Voice input not implemented yet');
  });
}

function sendMessage() {

  if (!chatInput) return;

  const text = (chatInput.value || '').trim();

  if (!text) return;

  if (heroScreen) {
    heroScreen.style.display = 'none';
  }

  addMessage(text, 'user');

  messages.push({ role: 'user', content: text });

  chatInput.value = '';

  setTimeout(() => {
    const response = generateFakeResponse(text) || "I'm not sure how to answer that yet. Please try a different question.";

    addMessage(response, 'ai');

    messages.push({ role: 'assistant', content: response });
  }, 1000);
}

function addMessage(text, type) {

  const div = document.createElement('div');

  div.classList.add('message');
  div.classList.add(type);

  div.innerText = text ?? '';

  chatArea.appendChild(div);

  chatArea.scrollTop = chatArea.scrollHeight;
}

function generateFakeResponse(input) {

  input = input.toLowerCase();

  if (input.includes('hello')) {
    return 'Hello Sir. Systems are fully operational.';
  }
  // Simple keyword-based replies — extend as needed
  if (input.includes('help') || input.includes('what')) {
    return 'I can help with coding, research, studies, and general questions.';
  }

  return null;
}