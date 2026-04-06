import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    
    // SIMULATION: In a real app, you'd fetch an API here
    const userData = { email, token: 'mock-token-123' };
    
    // Save to localStorage so our "Security Guard" knows we are in
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Send them to the dashboard!
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-md p-8">
        
        <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-white italic">COLLAB<span className="text-blue-500">BOARD</span></h2>
            <p className="text-zinc-500 text-sm mt-2">Manage your tasks with style.</p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex bg-zinc-800 p-1 rounded-xl mb-8">
          <button
            onClick={() => setIsSignup(false)}
            className={`flex-1 py-2 font-bold rounded-lg transition-all ${!isSignup ? 'bg-blue-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsSignup(true)}
            className={`flex-1 py-2 font-bold rounded-lg transition-all ${isSignup ? 'bg-blue-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'}`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="text-[10px] uppercase font-black text-zinc-500 ml-1">Email Address</label>
            <input
              type="email"
              className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white focus:border-blue-500 outline-none transition-all"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-[10px] uppercase font-black text-zinc-500 ml-1">Password</label>
            <input
              type="password"
              className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white focus:border-blue-500 outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl transition-all font-black uppercase tracking-widest text-sm shadow-lg shadow-blue-500/20"
          >
            {isSignup ? 'Create Account' : 'Sign In'}
          </button>

          <div className="relative flex items-center justify-center py-2">
            <div className="absolute w-full border-t border-zinc-800" />
            <span className="bg-zinc-900 px-3 text-zinc-500 text-[10px] font-bold uppercase z-10">Social Login</span>
          </div>

          <button
            type="button"
            onClick={handleAuth}
            className="flex items-center justify-center w-full gap-3 bg-white text-black py-3 rounded-xl hover:bg-zinc-200 transition font-bold text-sm"
          >
            <FcGoogle className="w-5 h-5" />
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;