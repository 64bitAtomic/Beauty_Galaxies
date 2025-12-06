import React, { useState, useRef, useEffect, useCallback } from "react";
import { FaComments, FaTimes, FaPaperPlane, FaCheckDouble, FaArrowDown } from "react-icons/fa";
import faq from "./faq";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hello 👋, I’m your Beauty Assistant! How can I help you today?",
      time: formatTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(false);
  // NEW STATE: Tracks the number of new messages when the user is not at the bottom
  const [newMessagesCount, setNewMessagesCount] = useState(0);

  const chatRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Format time helper
  function formatTime() {
    const now = new Date();
    return now.toLocaleString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    // When scrolling to the bottom, reset the indicator and hide the button immediately
    setShowScrollDown(false);
    setNewMessagesCount(0);
  }, []);

  // Check if user has scrolled up
  const handleScroll = () => {
    const el = chatRef.current;
    if (!el) return;

    // Determine if we are at the bottom (within a 1px tolerance)
    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 1;
    
    // Set visibility of the scroll down button
    setShowScrollDown(!isAtBottom);

    // If the user scrolls down to the bottom, reset the unread count
    if (isAtBottom) {
      setNewMessagesCount(0);
    }
  };

  // UPDATED: Logic for handling new messages and scrolling
  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;

    // Check if the user is currently at the bottom (tolerance < 1px)
    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 1;

    if (isAtBottom) {
      // If user is at the bottom or coming from a scroll down, auto-scroll and clear indicator
      scrollToBottom();
      setNewMessagesCount(0);
    } else {
      // If the user is scrolled up, increase the indicator count for a new bot message
      const lastMessage = messages[messages.length - 1];
      if (lastMessage && lastMessage.from === 'bot' && !isTyping) {
          // Only increment if the *new* message is a bot response and we are not at the bottom
          setNewMessagesCount(prev => prev + 1);
      }

      // Check the scroll state to make sure the button is shown when the content overflows
      handleScroll();
    }
    
  // We use the full messages array and isTyping to trigger this effect whenever content changes.
  }, [messages, isTyping, scrollToBottom]); 

  // Find FAQ answer
  const findAnswer = (userMessage) => {
    const lowerMsg = userMessage.toLowerCase();
    const matched = faq.find((f) => lowerMsg.includes(f.question));
    return matched
      ? matched.answer
      : "I’m not sure about that 🤔, but our team will assist you soon!";
  };

  // Handle sending a message
  const handleSend = () => {
    if (!input.trim()) return;
    const time = formatTime();

    // Reset indicator count on user message
    setNewMessagesCount(0);
    
    // Add user message
    const newMsg = { from: "user", text: input, time, status: "sending" };
    setMessages((prev) => [...prev, newMsg]);

    // Simulate sending
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m, i) =>
          i === prev.length - 1 ? { ...m, status: "sent" } : m
        )
      );
    }, 700);

    // Bot reply
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        const reply = findAnswer(input);
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: reply, time: formatTime() },
        ]);
        setIsTyping(false);
      }, 1200);
    }, 800);

    setInput("");
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      // We check if the click target is outside the chat window AND not the main chat button
      const chatButton = document.querySelector('.fixed.bottom-6.right-6');
      if (chatRef.current && !chatRef.current.contains(event.target) && (!chatButton || !chatButton.contains(event.target))) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-pink-500 text-white p-4 rounded-full shadow-lg hover:bg-pink-600 z-50"
      >
        {isOpen ? <FaTimes /> : <FaComments />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          ref={chatRef}
          onScroll={handleScroll} // This is for when the user actively scrolls
          className="fixed bottom-20 right-6 w-100 h-116 bg-white shadow-2xl rounded-2xl flex flex-col z-50"
        >
          {/* Header */}
          <div className="bg-pink-500 text-white p-3 rounded-t-2xl font-bold flex justify-between items-center">
            Beauty Assistant 💖
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 relative">
            {messages.map((msg, i) => (
              <div key={i} className="flex flex-col">
                <div
                  className={`p-2 rounded-lg max-w-[75%] text-sm ${
                    msg.from === "user"
                      ? "bg-pink-400 text-white ml-auto"
                      : "bg-gray-200 text-black mr-auto"
                  }`}
                >
                  {msg.text}
                  {/* Meta info: time + double tick */}
                  <div className="text-xs mt-1 flex items-center gap-1 justify-end">
                    <span className="opacity-80">{msg.time}</span>
                    {msg.from === "user" && msg.status === "sent" && (
                      <FaCheckDouble className="text-white text-xs" />
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Bot typing bubble */}
            {isTyping && (
              <div className="flex items-center space-x-2 bg-gray-200 rounded-lg px-3 py-2 max-w-[50%]">
                <div className="flex space-x-1">
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Scroll Down Button and Indicator (COMBINED) */}
          {showScrollDown && (
            <button
              onClick={scrollToBottom}
              // UPDATED POSITION: bottom-20 right-6 with padding to align it on the right side of the chat area
              className="absolute bottom-16 right-6 bg-white border border-gray-300 text-pink-500 p-2 rounded-full shadow-lg z-50 hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center gap-2"
            >
              {/* NEW: New Message Indicator */}
              {newMessagesCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold text-white bg-pink-500 rounded-full">
                  {newMessagesCount} new {newMessagesCount > 1 ? 'replies' : 'reply'}
                </span>
              )}
              <FaArrowDown />
            </button>
          )}

          {/* Input Area */}
          <div className="p-3 flex items-center bg-gray-50 rounded-b-2xl">
            <input
              className="flex-1 rounded-full px-3 py-2 text-sm outline-none bg-white shadow-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
            />
            <button
              onClick={handleSend}
              className="ml-2 text-pink-500 hover:text-pink-600"
            >
              <FaPaperPlane size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}