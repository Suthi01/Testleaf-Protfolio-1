import { useState } from 'react';
import { FaRobot, FaTimes } from 'react-icons/fa';

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState([
    { role: 'assistant', content: 'Hi! Ask me anything about AI, prompt engineering, or project ideas.' },
  ]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    setHistory((prev) => [...prev, { role: 'user', content: message }]);
    setHistory((prev) => [
      ...prev,
      { role: 'user', content: message },
      {
        role: 'assistant',
        content:
          'This is a demo AI assistant. For production, connect to a chatbot API or prompt-based backend.',
      },
    ]);
    setMessage('');
  };

  return (
    <div className={open ? 'chatbot-widget open' : 'chatbot-widget'}>
      <button className="chatbot-toggle button ghost" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaRobot />} {open ? 'Close AI Chat' : 'AI Chat'}
      </button>
      {open && (
        <div className="chatbot-panel glass-card">
          <div className="chat-history">
            {history.map((entry, index) => (
              <div key={index} className={`chat-line ${entry.role}`}>
                <span>{entry.content}</span>
              </div>
            ))}
          </div>
          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Type a question..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="button primary">
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
