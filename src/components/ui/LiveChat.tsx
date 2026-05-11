import React, { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';

interface ChatMessage {
  id: number;
  user: string;
  avatar: string;
  time: string;
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 1, user: 'System', avatar: '🤖', time: '23:45', text: 'Anyone up for a match?' },
  { id: 2, user: 'BattleMaster', avatar: '🧑‍🎤', time: '23:45', text: "I'm in! Let's do this!" },
  { id: 3, user: 'No.1Player', avatar: '🥷', time: '23:46', text: 'What game are we playing?' },
  { id: 4, user: 'GameKing', avatar: '🦁', time: '23:46', text: 'I made a 15k prize match. Anyone interested?' },
  { id: 5, user: 'ChoiGamer', avatar: '🧑', time: '23:47', text: 'Count me in!' },
  { id: 6, user: 'ProGamer', avatar: '😎', time: '23:48', text: "I've joined the match!" },
];

const RANDOM_MESSAGES = [
  "GG well played!", "Who wants to 1v1?", "Looking for a duo.", "Nice shot!",
  "Is the server lagging for anyone else?", "Let's gooo!", "I'm streaming this match.",
  "Need 1 more for squad.", "Wait for me, I'm logging in.", "That was crazy!"
];

const RANDOM_USERS = ["SniperGod", "FakerFan", "ToxicYasuo", "HealerMain", "RushB", "NoobSlayer"];
const RANDOM_AVATARS = ["🧙‍♂️", "🧛", "🧟", "🧝‍♀️", "🧞‍♂️", "🦸‍♂️"];

const LiveChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-chatting simulation every 2-4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      const newMsg: ChatMessage = {
        id: Date.now(),
        user: RANDOM_USERS[Math.floor(Math.random() * RANDOM_USERS.length)],
        avatar: RANDOM_AVATARS[Math.floor(Math.random() * RANDOM_AVATARS.length)],
        time: timeString,
        text: RANDOM_MESSAGES[Math.floor(Math.random() * RANDOM_MESSAGES.length)]
      };
      
      setMessages(prev => [...prev, newMsg]);
    }, 2500 + Math.random() * 2000); // Between 2.5 and 4.5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    setMessages([...messages, { id: Date.now(), user: 'GAMER01', avatar: '🧑', time: timeString, text: input }]);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, fontWeight: 700 }}>Live Chat</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }} />
          <span style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>120</span>
        </div>
      </div>

      {/* Messages Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {messages.map((m) => (
          <div key={m.id} style={{ display: 'flex', gap: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: 'var(--surface-3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0
            }}>
              {m.avatar}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>{m.user}</span>
                <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{m.time}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>
                {m.text}
              </div>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
        <form onSubmit={handleSend} style={{ position: 'relative' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            style={{
              width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '10px 36px 10px 12px', fontSize: 12, color: '#fff', outline: 'none'
            }}
          />
          <button type="submit" style={{ position: 'absolute', right: 12, top: 10, background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default LiveChat;
