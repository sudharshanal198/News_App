import { useEffect, useState } from 'react';
import { SwapsAPI } from '../services/api';

function SwapRow({ swap, onRespond }) {
  return (
    <div className="bg-white rounded-xl shadow-card p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <div className="font-heading font-semibold">{swap.skill?.title}</div>
        <div className="text-sm text-gray-600">With {swap.partner?.username}</div>
        <div className="text-xs text-gray-500">Status: {swap.status}</div>
      </div>
      {swap.status === 'pending' && (
        <div className="flex gap-2">
          <button onClick={() => onRespond(swap._id, 'accepted')} className="px-4 py-2 rounded-lg bg-secondary text-white">Accept</button>
          <button onClick={() => onRespond(swap._id, 'declined')} className="px-4 py-2 rounded-lg bg-gray-200">Decline</button>
        </div>
      )}
      {swap.status === 'accepted' && (
        <a href="/chat" className="px-4 py-2 rounded-lg bg-primary text-white">Open Chat</a>
      )}
    </div>
  );
}

function Swaps() {
  const [swaps, setSwaps] = useState([]);

  const load = async () => {
    const { data } = await SwapsAPI.list();
    setSwaps(data);
  };

  useEffect(() => {
    load();
  }, []);

  const onRespond = async (swapId, status) => {
    await SwapsAPI.respond(swapId, status);
    await load();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
      <h2 className="text-2xl font-heading font-bold">Your Skill Swaps</h2>
      {swaps.map((s) => (
        <SwapRow key={s._id} swap={s} onRespond={onRespond} />
      ))}
      {swaps.length === 0 && (
        <div className="text-gray-500">No swaps yet. Browse skills to request a swap.</div>
      )}
    </div>
  );
}

export default Swaps;
