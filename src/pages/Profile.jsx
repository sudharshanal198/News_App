import { useEffect, useState } from 'react';
import api from '../services/api';

function Profile() {
  const [form, setForm] = useState({ bio: '', skillsOffered: '', skillsWanted: '', availability: '', avatarUrl: '' });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    api.get('/users/me').then(({ data }) => setForm({
      bio: data.bio || '',
      skillsOffered: (data.skillsOffered || []).join(', '),
      skillsWanted: (data.skillsWanted || []).join(', '),
      availability: data.availability || '',
      avatarUrl: data.avatarUrl || '',
    }));
  }, []);

  const save = async () => {
    await api.put('/users/me', {
      ...form,
      skillsOffered: form.skillsOffered.split(',').map(s=>s.trim()).filter(Boolean),
      skillsWanted: form.skillsWanted.split(',').map(s=>s.trim()).filter(Boolean),
    });
    alert('Profile saved');
  };

  const onAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('avatar', file);
    await api.post('/users/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    alert('Avatar uploaded');
  };

  return (
    <div className={`max-w-3xl mx-auto px-4 py-8 ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white rounded-xl shadow-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-heading font-bold">Profile & Settings</h2>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={darkMode} onChange={()=>setDarkMode(!darkMode)} />
            Dark mode
          </label>
        </div>
        <div className="mt-6 grid gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Bio</label>
            <textarea className="w-full border rounded-lg px-3 py-2" rows="3" value={form.bio} onChange={(e)=>setForm({...form, bio: e.target.value})} />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Skills Offered</label>
              <input className="w-full border rounded-lg px-3 py-2" value={form.skillsOffered} onChange={(e)=>setForm({...form, skillsOffered: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Skills Wanted</label>
              <input className="w-full border rounded-lg px-3 py-2" value={form.skillsWanted} onChange={(e)=>setForm({...form, skillsWanted: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Availability</label>
            <input className="w-full border rounded-lg px-3 py-2" value={form.availability} onChange={(e)=>setForm({...form, availability: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Profile Picture URL</label>
            <input className="w-full border rounded-lg px-3 py-2" value={form.avatarUrl} onChange={(e)=>setForm({...form, avatarUrl: e.target.value})} />
            <div className="mt-2">
              <label className="block text-sm font-medium mb-1">Or upload a file</label>
              <input type="file" accept="image/*" onChange={onAvatarChange} />
            </div>
          </div>
          <div className="flex justify-end">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-secondary text-white">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
