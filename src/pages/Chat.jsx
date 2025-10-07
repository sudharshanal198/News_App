import { useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { MessagesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Chat() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const socketRef = useRef(null);

  const socket = useMemo(() => io('/', { path: '/socket.io' }), []);

  useEffect(() => {
    socketRef.current = socket;
    socket.on('connect', () => {});
    socket.on('message', (msg) => {
      if (msg.from === active?._id || msg.to === active?._id) {
        setMessages((prev) => [...prev, msg]);
      }
    });
    if (user?._id) {
      socket.emit('register', user._id);
    }
    return () => {
      socket.disconnect();
    };
  }, [socket, active]);

  useEffect(() => {
    MessagesAPI.conversations().then(({ data }) => setConversations(data));
  }, []);

  const openThread = async (peer) => {
    setActive(peer);
    const { data } = await MessagesAPI.thread(peer._id);
    setMessages(data);
  };

  const send = async () => {
    if (!text.trim() || !active) return;
    try {
      await MessagesAPI.send(active._id, text);
      socket.emit('message', { to: active._id, from: user?._id, text, isMine: true });
      setMessages((prev) => [...prev, { text, isMine: true }]);
    } finally {
      setText('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-12 gap-6">
      <aside className="col-span-12 md:col-span-4 bg-white rounded-xl shadow-card p-4">
        <h3 className="font-heading font-semibold mb-3">Conversations</h3>
        <div className="space-y-2 max-h-[70vh] overflow-auto">
          {conversations.map((c) => (
            <button key={c._id} onClick={() => openThread(c)} className={`w-full text-left px-3 py-2 rounded-lg ${active?._id === c._id ? 'bg-primary text-white' : 'bg-gray-50 hover:bg-gray-100'}`}>
              {c.username}
            </button>
          ))}
        </div>
      </aside>
      <section className="col-span-12 md:col-span-8 bg-white rounded-xl shadow-card flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-heading font-semibold">{active ? active.username : 'Select a conversation'}</h3>
        </div>
        <div className="flex-1 p-4 space-y-2 overflow-auto">
          {messages.map((m, idx) => (
            <div key={idx} className={`max-w-xs md:max-w-md px-3 py-2 rounded-xl ${m.isMine ? 'bg-primary text-white ml-auto' : 'bg-gray-100'}`}>
              {m.text}
            </div>
          ))}
        </div>
        <div className="p-3 border-t flex gap-2">
          <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type a message..." className="flex-1 border rounded-lg px-3 py-2" />
          <button onClick={send} className="px-4 py-2 rounded-lg bg-primary text-white">Send</button>
        </div>
      </section>
    </div>
  );
}

export default Chat;
