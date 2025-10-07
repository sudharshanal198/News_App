import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function MainLayout() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <span className="text-2xl font-heading font-bold text-primary">SkillSwap</span>
          </NavLink>
          <nav className="flex items-center gap-4">
            {isAuthenticated && (
              <>
                <NavLink to="/dashboard" className={({isActive}) => `px-3 py-2 rounded-lg ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Dashboard</NavLink>
                <NavLink to="/browse" className={({isActive}) => `px-3 py-2 rounded-lg ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Browse</NavLink>
                <NavLink to="/swaps" className={({isActive}) => `px-3 py-2 rounded-lg ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Swaps</NavLink>
                <NavLink to="/chat" className={({isActive}) => `px-3 py-2 rounded-lg ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Chat</NavLink>
                <NavLink to="/profile" className={({isActive}) => `px-3 py-2 rounded-lg ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>Profile</NavLink>
              </>
            )}
            {!isAuthenticated ? (
              <NavLink to="/" className="px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90">Login</NavLink>
            ) : (
              <button onClick={logout} className="px-4 py-2 rounded-lg bg-secondary text-white hover:opacity-90">Logout {user?.username ? `· ${user.username}` : ''}</button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-12 border-t">
        <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-gray-600 flex items-center justify-between">
          <p>© {new Date().getFullYear()} SkillSwap. Swap Skills. Grow Together.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
