"use client";

import { FormEvent, useMemo, useState } from "react";
import { SupportReply } from "@/lib/responses";

type Message = {
  id: string;
  role: "assistant" | "user";
  heading?: string;
  body: string;
  actions?: SupportReply["actions"];
};

const initialReply: SupportReply = {
  heading: "Welcome to Mercedes-Benz Concierge",
  body:
    "It’s a pleasure to assist you. Ask about Mercedes-Benz vehicles, features, ownership, or services at any time.",
  actions: [
    {
      label: "Find a Dealer",
      description: "Connect with your nearest authorized Mercedes-Benz specialist.",
      href: "https://www.mercedes-benz.com/en/dealers/",
    },
  ],
};

function createAssistantMessage(reply: SupportReply): Message {
  return {
    id: crypto.randomUUID(),
    role: "assistant",
    heading: reply.heading,
    body: reply.body,
    actions: reply.actions,
  };
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    createAssistantMessage(initialReply),
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const lastAssistantMessage = useMemo(
    () => messages.filter((message) => message.role === "assistant").slice(-1)[0],
    [messages]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;

    const question = input.trim();
    setInput("");

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      body: question,
    };
    setMessages((prev) => [...prev, userMessage]);

    setIsSending(true);
    try {
      const response = await fetch("/api/respond", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const reply = (await response.json()) as SupportReply;
      setMessages((prev) => [...prev, createAssistantMessage(reply)]);
    } catch (error) {
      console.error("Failed to fetch support reply", error);
      setMessages((prev) => [
        ...prev,
        createAssistantMessage({
          heading: "We’ll Take Care of This",
          body:
            "I’m unable to reach the concierge service right now. Please contact Mercedes-Benz Customer Care directly and we’ll ensure you’re supported promptly.",
          actions: [
            {
              label: "Contact Mercedes-Benz",
              description:
                "Speak directly with a Mercedes-Benz Customer Care representative.",
              href: "https://www.mercedes-benz.com/en/services/customer-support/",
            },
          ],
        }),
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="chat-panel" aria-label="Mercedes-Benz Virtual Assistant">
      <div className="chat-panel__messages" role="log" aria-live="polite">
        {messages.map((message) => (
          <article
            key={message.id}
            className={`chat-message chat-message--${message.role}`}
          >
            <div className="chat-message__meta">
              <span aria-hidden className="chat-message__badge">
                {message.role === "assistant" ? "MB" : "You"}
              </span>
              <span className="chat-message__role">
                {message.role === "assistant"
                  ? "Mercedes-Benz Concierge"
                  : "You"}
              </span>
            </div>
            {message.heading && (
              <h3 className="chat-message__heading">{message.heading}</h3>
            )}
            <p className="chat-message__body">{message.body}</p>
            {message.actions && message.actions.length > 0 && (
              <ul className="chat-message__actions">
                {message.actions.map((action) => (
                  <li key={`${message.id}-${action.href}`}>
                    <a
                      className="chat-message__action-button"
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{action.label}</span>
                      <small>{action.description}</small>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      <form className="chat-panel__form" onSubmit={handleSubmit}>
        <label className="chat-panel__label" htmlFor="question">
          Ask the Mercedes-Benz concierge
        </label>
        <div className="chat-panel__input-wrapper">
          <input
            id="question"
            name="question"
            className="chat-panel__input"
            placeholder="Example: Tell me about the EQS range"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            required
          />
          <button
            className="chat-panel__submit"
            type="submit"
            disabled={isSending}
            aria-disabled={isSending}
          >
            {isSending ? "Sending…" : "Send"}
          </button>
        </div>
        {lastAssistantMessage?.heading && (
          <p className="chat-panel__note">
            Latest concierge insight: {lastAssistantMessage.heading}
          </p>
        )}
      </form>
    </section>
  );
}
