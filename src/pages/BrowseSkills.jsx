import { useEffect, useState } from 'react';
import { SkillsAPI, SwapsAPI } from '../services/api';

function SkillCard({ skill, onRequest }) {
  return (
    <div className="bg-white rounded-xl shadow-card p-5 flex flex-col">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-heading font-bold">{skill.title}</h3>
        <span className="text-xs px-2 py-1 rounded bg-gray-100">{skill.category}</span>
      </div>
      <p className="mt-2 text-gray-600 line-clamp-3">{skill.description}</p>
      <div className="mt-3 text-sm text-gray-500">By {skill.provider?.username || 'Anonymous'}</div>
      <div className="mt-1 text-sm"><span className="text-gray-500">Wants:</span> {skill.swapFor}</div>
      <button onClick={() => onRequest(skill)} className="mt-4 px-4 py-2 rounded-lg bg-primary text-white">Request Swap</button>
    </div>
  );
}

function BrowseSkills() {
  const [skills, setSkills] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    SkillsAPI.list(q, category).then(({ data }) => setSkills(data));
  }, [q, category]);

  const requestSwap = async (skill) => {
    await SwapsAPI.request(skill._id);
    alert('Swap request sent!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <input placeholder="Search for a skill..." value={q} onChange={(e)=>setQ(e.target.value)} className="w-full md:max-w-md border rounded-lg px-3 py-2" />
        <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border rounded-lg px-3 py-2">
          <option value="">All Categories</option>
          <option>Music</option>
          <option>Coding</option>
          <option>Art</option>
          <option>Cooking</option>
        </select>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((s) => (
          <SkillCard key={s._id} skill={s} onRequest={requestSwap} />
        ))}
      </div>
    </div>
  );
}

export default BrowseSkills;
