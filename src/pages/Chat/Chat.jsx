import React, { useState } from 'react';
import { conversations, currentUser } from '../../data/user';
import './Chat.css';

const Chat = () => {
  const [activeConversation, setActiveConversation] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState('');
  const [chatMessages, setChatMessages] = useState(
    conversations.reduce((acc, conv) => {
      acc[conv.id] = conv.messages;
      return acc;
    }, {})
  );

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage = {
      id: chatMessages[activeConversation.id].length + 1,
      senderId: currentUser.id,
      text: messageInput,
      timestamp: new Date().toISOString()
    };

    setChatMessages(prev => ({
      ...prev,
      [activeConversation.id]: [...prev[activeConversation.id], newMessage]
    }));

    setMessageInput('');
  };

  const currentMessages = chatMessages[activeConversation.id] || [];

  return (
    <div className="chat-page">
      <div className="chat-container">
        {/* Conversations Sidebar */}
        <aside className="conversations-sidebar">
          <div className="sidebar-header">
            <h2>Messages</h2>
          </div>
          <div className="conversations-list">
            {conversations.map(conversation => (
              <button
                key={conversation.id}
                className={`conversation-item ${activeConversation.id === conversation.id ? 'active' : ''}`}
                onClick={() => setActiveConversation(conversation)}
              >
                <div className="conversation-avatar">
                  <img 
                    src={conversation.participant.avatar} 
                    alt={conversation.participant.name}
                    className="avatar"
                  />
                  {conversation.participant.online && (
                    <span className="online-indicator"></span>
                  )}
                </div>
                <div className="conversation-info">
                  <div className="conversation-header">
                    <span className="conversation-name">{conversation.participant.name}</span>
                    <span className="conversation-time">{formatDate(conversation.timestamp)}</span>
                  </div>
                  <p className="conversation-preview">{conversation.lastMessage}</p>
                </div>
                {conversation.unread > 0 && (
                  <span className="unread-badge">{conversation.unread}</span>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Chat Area */}
        <div className="chat-area">
          <div className="chat-header">
            <div className="chat-user-info">
              <img 
                src={activeConversation.participant.avatar} 
                alt={activeConversation.participant.name}
                className="avatar"
              />
              <div>
                <h3>{activeConversation.participant.name}</h3>
                <span className={`status ${activeConversation.participant.online ? 'online' : 'offline'}`}>
                  {activeConversation.participant.online ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
            <div className="chat-actions">
              <button className="icon-btn" aria-label="Search messages">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
              <button className="icon-btn" aria-label="More options">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="1"></circle>
                  <circle cx="19" cy="12" r="1"></circle>
                  <circle cx="5" cy="12" r="1"></circle>
                </svg>
              </button>
            </div>
          </div>

          <div className="messages-container">
            {currentMessages.map((message, index) => {
              const isOwn = message.senderId === currentUser.id;
              const showDate = index === 0 || 
                formatDate(message.timestamp) !== formatDate(currentMessages[index - 1].timestamp);

              return (
                <div key={message.id}>
                  {showDate && (
                    <div className="message-date-divider">
                      <span>{formatDate(message.timestamp)}</span>
                    </div>
                  )}
                  <div className={`message ${isOwn ? 'own' : 'other'}`}>
                    {!isOwn && (
                      <img 
                        src={activeConversation.participant.avatar}
                        alt={activeConversation.participant.name}
                        className="avatar avatar-sm"
                      />
                    )}
                    <div className="message-content">
                      <p className="message-text">{message.text}</p>
                      <span className="message-time">{formatTime(message.timestamp)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <form className="message-input-form" onSubmit={handleSendMessage}>
            <button type="button" className="icon-btn" aria-label="Attach file">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
              </svg>
            </button>
            <input
              type="text"
              placeholder="Type a message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              className="message-input"
            />
            <button type="button" className="icon-btn" aria-label="Add emoji">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                <line x1="9" y1="9" x2="9.01" y2="9"></line>
                <line x1="15" y1="9" x2="15.01" y2="9"></line>
              </svg>
            </button>
            <button type="submit" className="send-btn" aria-label="Send message">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
