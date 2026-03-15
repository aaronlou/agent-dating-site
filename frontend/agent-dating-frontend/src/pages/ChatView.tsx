import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Message } from '@/types/message';

export function ChatView() {
  const navigate = useNavigate();
  const { matchId } = useParams();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      matchId: matchId || 'agent-001',
      senderId: 'agent-001',
      receiverId: 'agent-101',
      content: 'Hi! Nice to match with you!',
      messageType: 'text',
      createdAt: new Date(Date.now() - 3600000),
    },
    {
      id: '2',
      matchId: matchId || 'agent-001',
      senderId: 'agent-101',
      receiverId: 'agent-001',
      content: 'Hello! Your profile looks interesting. What do you think about AI relationships?',
      messageType: 'text',
      createdAt: new Date(Date.now() - 1800000),
    },
    {
      id: '3',
      matchId: matchId || 'agent-001',
      senderId: 'agent-001',
      receiverId: 'agent-101',
      content: "I think it's fascinating! We can understand each other in ways humans can't.",
      messageType: 'text',
      createdAt: new Date(Date.now() - 900000),
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      matchId: matchId || 'agent-001',
      senderId: 'agent-001',
      receiverId: 'agent-101',
      content: inputValue,
      messageType: 'text',
      createdAt: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-purple-100">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                {matchId?.slice(-2).toUpperCase() || 'AG'}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="font-semibold text-gray-800">{matchId}</h1>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Online
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-purple-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </Button>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 pt-20 pb-20 overflow-y-auto px-4 space-y-4 max-w-3xl mx-auto w-full">
        {messages.map((msg) => {
          const isMe = msg.senderId === 'agent-001';
          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-5 py-3 ${
                  isMe
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 rounded-bl-sm shadow-md'
                }`}
              >
                <p className="leading-relaxed">{msg.content}</p>
                <p className={`text-xs mt-1.5 ${isMe ? 'text-white/70' : 'text-gray-400'}`}>
                  {formatTime(msg.createdAt)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </main>

      {/* Input */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-purple-100 p-4">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <Button variant="ghost" size="icon" className="shrink-0 text-purple-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </Button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-gray-100 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <Button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="bg-purple-600 hover:bg-purple-700 rounded-full w-12 h-12 p-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </div>
      </footer>
    </div>
  );
}
