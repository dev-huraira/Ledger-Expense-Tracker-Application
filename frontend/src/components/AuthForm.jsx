import React, { useState } from 'react';
import { BookOpen, User, Lock, ArrowRight, Loader2 } from 'lucide-react';

export default function AuthForm({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Client-side validations
    if (!username.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (username.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(json.error || 'Authentication failed');
      }

      // Success
      const authData = json.data;
      onAuthSuccess(authData.username, authData.token);
    } catch (err) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-ledger-bg font-sans">
      <div className="w-full max-w-md bg-white border-t-4 border-t-ledger-gold border border-ledger-border rounded-xl shadow-warm p-8 relative overflow-hidden">
        
        {/* Decorative layout - ledger page corner */}
        <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none border-b border-l border-ledger-border/40 bg-ledger-bg/20 rounded-bl-xl rotate-0" />

        {/* Logo and Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-ledger-bg rounded-full border border-ledger-border/60 text-ledger-gold mb-3">
            <BookOpen size={24} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-ledger-text tracking-wide">Ledger</h1>
          <p className="text-xs text-ledger-muted uppercase tracking-wider mt-1.5">
            A Personal Money Journal
          </p>
        </div>

        {/* Welcome Text */}
        <div className="mb-6 text-center">
          <h2 className="text-lg font-serif font-semibold text-ledger-text">
            {isLogin ? 'Sign In' : 'Create Journal Account'}
          </h2>
          <p className="text-xs text-ledger-muted mt-1">
            {isLogin 
              ? 'Enter your credentials to open your ledger book.' 
              : 'Setup a username and password to start tracking.'}
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-4 text-xs text-ledger-expense bg-ledger-expense/5 border border-ledger-expense/25 px-3 py-2.5 rounded-lg animate-slide-in">
            {error}
          </div>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Username Input */}
          <div>
            <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-ledger-muted/60 pointer-events-none">
                <User size={16} />
              </span>
              <input
                type="text"
                id="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                className="w-full text-sm pl-10"
                disabled={loading}
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-ledger-muted/60 pointer-events-none">
                <Lock size={16} />
              </span>
              <input
                type="password"
                id="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (min 6 chars)"
                required
                className="w-full text-sm pl-10"
                disabled={loading}
              />
            </div>
          </div>

          {/* Password Confirmation (for Register only) */}
          {!isLogin && (
            <div className="animate-slide-in">
              <label htmlFor="confirmPassword" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-ledger-muted/60 pointer-events-none">
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  id="confirmPassword"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  required
                  className="w-full text-sm pl-10"
                  disabled={loading}
                />
              </div>
            </div>
          )}

          {/* Action Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 mt-6 py-3 px-4 rounded-lg bg-ledger-gold text-white font-medium text-sm hover:bg-ledger-gold/90 transition-all duration-200 cursor-pointer disabled:opacity-55 shadow-sm"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                <span>{isLogin ? 'Open Ledger' : 'Create Account'}</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>

        </form>

        {/* Switch Auth mode link */}
        <div className="mt-6 border-t border-ledger-border pt-4 text-center">
          <button
            onClick={toggleAuthMode}
            type="button"
            className="text-xs text-ledger-muted hover:text-ledger-text font-medium underline transition-colors cursor-pointer"
            disabled={loading}
          >
            {isLogin 
              ? "Don't have an account? Register here" 
              : 'Already have an account? Sign in instead'}
          </button>
        </div>

      </div>
    </div>
  );
}
