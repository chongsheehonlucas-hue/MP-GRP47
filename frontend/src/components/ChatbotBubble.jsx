// Floating shortcut shared by the student and instructor dashboards.
// Opens the existing Vite chatbot page in a new tab so dashboard login state stays intact.
function ChatbotBubble() {
  return (
    <a
      className="chatbot-bubble"
      href="/chatbot.html"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open AI chatbot in a new tab"
      title="Open AI chatbot"
    >
      <svg
        className="chatbot-bubble__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.3-.7L4 20l1.7-4.5A7.5 7.5 0 1 1 20 11.5Z" />
        <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="3" />
      </svg>
      <span className="chatbot-bubble__hint" aria-hidden="true">Ask AI</span>
    </a>
  );
}

export default ChatbotBubble;
