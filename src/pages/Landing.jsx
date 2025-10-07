import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Landing() {
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(form.email, form.password);
        navigate('/dashboard');
      } else {
        if (form.password !== form.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        await signup(form.username, form.email, form.password);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] bg-gradient-to-b from-white to-background">
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-text leading-tight">
            Swap Skills. <span className="text-primary">Grow Together.</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-xl">
            SkillSwap connects learners and mentors to exchange skills without money. Share what you know and learn what you love.
          </p>
          <div className="mt-6 flex gap-3">
            <button onClick={() => setIsLogin(true)} className="px-5 py-3 rounded-lg bg-primary text-white shadow-card">Login</button>
            <button onClick={() => setIsLogin(false)} className="px-5 py-3 rounded-lg bg-secondary text-white shadow-card">Sign Up</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6">
          <form onSubmit={onSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-1">Username</label>
                <input className="w-full border rounded-lg px-3 py-2" value={form.username} onChange={(e)=>setForm({...form, username: e.target.value})} required />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="w-full border rounded-lg px-3 py-2" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input type="password" className="w-full border rounded-lg px-3 py-2" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} required />
            </div>
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-1">Confirm Password</label>
                <input type="password" className="w-full border rounded-lg px-3 py-2" value={form.confirmPassword} onChange={(e)=>setForm({...form, confirmPassword: e.target.value})} required />
              </div>
            )}

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <button type="submit" disabled={loading} className={`w-full justify-center px-5 py-3 rounded-lg ${isLogin ? 'bg-primary' : 'bg-secondary'} text-white`}>
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
            </button>

            <div className="text-center text-sm text-gray-600">
              {isLogin ? (
                <span>New here? <button type="button" className="text-secondary" onClick={()=>setIsLogin(false)}>Create an account</button></span>
              ) : (
                <span>Already have an account? <button type="button" className="text-primary" onClick={()=>setIsLogin(true)}>Login</button></span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Landing;
