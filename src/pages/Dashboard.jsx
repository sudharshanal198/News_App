import { useAuth } from '../context/AuthContext';

function StatCard({ label, value }) {
  return (
    <div className="bg-white shadow-card rounded-xl p-6">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-3xl font-heading font-bold mt-2">{value}</div>
    </div>
  );
}

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-heading font-bold">Welcome back{user?.username ? `, ${user.username}` : ''}!</h2>
        <p className="text-gray-600">Manage your skills, swaps, and conversations.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <StatCard label="Skills Shared" value={user?.stats?.shared ?? 0} />
        <StatCard label="Skills Learned" value={user?.stats?.learned ?? 0} />
        <StatCard label="Pending Swaps" value={user?.stats?.pending ?? 0} />
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <a href="/browse" className="bg-primary text-white rounded-xl p-6 shadow-card hover:opacity-95">Browse Skills</a>
        <a href="/chat" className="bg-secondary text-white rounded-xl p-6 shadow-card hover:opacity-95">Chat</a>
        <a href="/profile" className="bg-accent text-white rounded-xl p-6 shadow-card hover:opacity-95">Manage Profile</a>
      </div>
    </div>
  );
}

export default Dashboard;
