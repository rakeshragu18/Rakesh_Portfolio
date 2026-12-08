import ReactMarkdown from "react-markdown";
import { useEffect, useRef, useState } from 'react';
import './RockyChatbot.css';

const API_URL =
  'https://rocky-ai-rag-api.rakeshragu18.workers.dev/api/chat';

const SUGGESTED_QUESTIONS = [
  "Tell me about Rakesh's professional background.",
  "What projects has Rakesh worked on?",
  "What are Rakesh's Agile and Scrum skills?",
  "Why is Rakesh transitioning into Product Management?",
];

interface Source {
  file: string;
  section?: string;
  category?: string;
}

interface ChatMessage {
  id: number;
  role: 'assistant' | 'user';
  content: string;
  sources?: Source[];
}

export function RockyChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        "Hi! I'm Rocky AI, your portfolio assistant. Ask me about Rakesh's professional experience, projects, skills, certifications, or AI learning journey.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const sendMessage = async (question?: string) => {
    const message = (question ?? input).trim();

    if (!message || isLoading) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        role: 'user',
        content: message,
      },
    ]);

    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to get a response. Please try again.'
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: data.answer || 'I could not generate an answer.',
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.';

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="rocky-chatbot">
      {isOpen && (
        <section
          className="rocky-chat-window"
          aria-label="Rocky AI chat window"
        >
          <header className="rocky-chat-header">
            <div className="rocky-chat-brand">
              <div className="rocky-chat-avatar" aria-hidden="true">
                R
              </div>

              <div>
                <h2>Rocky AI</h2>
                <span className="rocky-chat-status">
                  <span className="rocky-status-dot" />
                  Portfolio Assistant
                </span>
              </div>
            </div>

            <button
              type="button"
              className="rocky-chat-close"
              onClick={handleClose}
              aria-label="Close chat"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div
            className="rocky-chat-messages"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`rocky-message-row ${
                  message.role === 'user' ? 'rocky-user-row' : ''
                }`}
              >
                <div
                  className={`rocky-message ${
                    message.role === 'user'
                      ? 'rocky-user-message'
                      : 'rocky-assistant-message'
                  }`}
                >
                  <div className="rocky-markdown">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>

                  {message.sources && message.sources.length > 0 && (
                    <div className="rocky-sources">
                      <span className="rocky-sources-heading">
                        Sources
                      </span>

                      {message.sources.map((source, index) => (
                        <div
                          className="rocky-source"
                          key={`${source.file}-${index}`}
                        >
                          <span>{source.file}</span>
                          {source.section && (
                            <small>{source.section}</small>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="rocky-message-row">
                <div className="rocky-message rocky-assistant-message rocky-typing">
                  <span />
                  <span />
                  <span />
                  <span className="rocky-sr-only">
                    Rocky AI is thinking
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="rocky-suggestions">
              <span>Suggested questions</span>

              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => void sendMessage(question)}
                  disabled={isLoading}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form className="rocky-chat-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask Rocky anything..."
              aria-label="Type your question"
              maxLength={1000}
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </form>

          <div className="rocky-chat-footer">
            Powered by Rocky AI · Portfolio Knowledge Assistant
          </div>
        </section>
      )}

      <button
        type="button"
        className={`rocky-chat-launcher ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? 'Close Rocky AI chat' : 'Open Rocky AI chat'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
