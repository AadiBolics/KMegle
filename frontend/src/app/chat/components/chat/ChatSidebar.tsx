"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ChatMessage } from "../../types/chat";
import CallIcon from "./CallIcon";
export default function ChatSidebar({
  messages,
  chatInput,
  setChatInput,
  onSendMessage,
  ready,
  onClose,
  onRead,
  onRemove,
}: {
  messages: ChatMessage[];
  chatInput: string;
  setChatInput: (s: string) => void;
  onSendMessage: (e: FormEvent) => void;
  ready: boolean;
  onClose?: () => void;
  onRead?: () => void;
  onRemove?: () => void;
}) {
  const log = useRef<HTMLDivElement>(null),
    nearBottom = useRef(true);
  const [unread, setUnread] = useState(false);
  const scroll = () => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
    nearBottom.current = true;
    setUnread(false);
    onRead?.();
  };
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    if (nearBottom.current) {
      el.scrollTop = el.scrollHeight;
      if (document.visibilityState === "visible") onRead?.();
    } else if (messages.length) queueMicrotask(() => setUnread(true));
  }, [messages, onRead]);
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible" && nearBottom.current)
        onRead?.();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [onRead]);
  return (
    <aside className="call-chat" aria-label="Conversation">
      <header>
        <div>
          <h2>Chat</h2>
          <p>
            {ready
              ? "Live direct campus chat"
              : "Opens when your match connects"}
          </p>
        </div>
        <div className="chat-heading-actions">
          {onRemove && (
            <button
              className="quiet-button"
              onClick={onRemove}
              aria-label="Remove chat bubble"
              title="Remove chat bubble"
            >
              Dismiss
            </button>
          )}
          {onClose && (
            <button
              className="quiet-button chat-close-btn"
              onClick={onClose}
              aria-label={onRemove ? "Minimize chat" : "Close chat"}
            >
              ✕
            </button>
          )}
        </div>
      </header>
      <div
        ref={log}
        className="message-log"
        role="log"
        aria-label="Messages"
        aria-live="polite"
        aria-relevant="additions text"
        onScroll={() => {
          const el = log.current;
          if (el) {
            nearBottom.current =
              el.scrollHeight - el.scrollTop - el.clientHeight < 64;
            if (nearBottom.current) {
              setUnread(false);
              if (document.visibilityState === "visible") onRead?.();
            }
          }
        }}
      >
        {!messages.length && (
          <div className="chat-empty">
            <span className="chat-empty-badge" aria-hidden="true">
              <CallIcon name="chat" />
            </span>
            <h3>Say hello to campus.</h3>
            <p>
              Ask about their hostel, their favorite chai spot, or what
              they&apos;re building.
            </p>
          </div>
        )}
        {messages.map((m, i) => (
          <div className={`message ${m.sender} animate-message-pop`} key={m.id || i}>
            {m.sender !== "system" && (
              <span>{m.sender === "me" ? "You ✓✓" : "Student"}</span>
            )}
            <p>{m.text}</p>
          </div>
        ))}
      </div>
      {unread && (
        <button className="new-messages" onClick={scroll}>
          New messages ↓
        </button>
      )}
      <form className="message-composer" onSubmit={onSendMessage}>
        <label className="sr-only" htmlFor="chat-message">
          Message student
        </label>
        <input
          id="chat-message"
          maxLength={1000}
          placeholder={ready ? "Type a message…" : "Waiting for connection…"}
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          disabled={!ready}
        />
        <button
          className="primary-button composer-send-btn"
          type="submit"
          disabled={!ready || !chatInput.trim()}
          aria-label="Send message"
        >
          <CallIcon name="send" />
        </button>
      </form>
      <p className="chat-footnote">Be kind. Keep personal details private.</p>
    </aside>
  );
}
