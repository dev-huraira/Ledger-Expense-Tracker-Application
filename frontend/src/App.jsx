import React, { useState, useEffect } from 'react';
import { BookOpen, AlertCircle, RefreshCw, LogOut } from 'lucide-react';
import BalanceHeader from './components/BalanceHeader';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import CategoryBreakdown from './components/CategoryBreakdown';
import AuthForm from './components/AuthForm';
import * as api from './api';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('ledger_token') || null);
  const [username, setUsername] = useState(() => localStorage.getItem('ledger_username') || '');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Sync transactions whenever token changes
  useEffect(() => {
    if (token) {
      loadTransactions();
    } else {
      setTransactions([]);
    }
  }, [token]);

  const loadTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch transactions. Please check if the backend is running.');
      // If token expired or invalid, log out
      if (err.message.includes('authorized') || err.message.includes('token') || err.message.includes('verification')) {
        handleSignOut();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (payload) => {
    setError(null);
    try {
      if (editingTransaction) {
        // Update route
        const updated = await api.updateTransaction(editingTransaction.id, payload);
        setTransactions(prev => prev.map(t => t.id === editingTransaction.id ? updated : t));
        setEditingTransaction(null);
      } else {
        // Create route
        const created = await api.createTransaction(payload);
        // Prepend new transaction, keeping list sorted (newest first)
        setTransactions(prev => [created, ...prev]);
      }
    } catch (err) {
      setError(err.message || 'Failed to save transaction.');
    }
  };

  const handleEditSelect = (transaction) => {
    setEditingTransaction(transaction);
    // Smooth scroll to form on mobile devices when editing is triggered
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Are you sure you want to delete this line from the ledger?')) {
      return;
    }
    setError(null);
    try {
      await api.deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
      // If we delete the one we're editing, cancel editing
      if (editingTransaction && editingTransaction.id === id) {
        setEditingTransaction(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to delete transaction.');
    }
  };

  const handleAuthSuccess = (uname, jwtToken) => {
    localStorage.setItem('ledger_token', jwtToken);
    localStorage.setItem('ledger_username', uname);
    setToken(jwtToken);
    setUsername(uname);
  };

  const handleSignOut = () => {
    localStorage.removeItem('ledger_token');
    localStorage.removeItem('ledger_username');
    setToken(null);
    setUsername('');
    setTransactions([]);
    setEditingTransaction(null);
  };

  // If not authenticated, render the Login / Registration screen
  if (!token) {
    return <AuthForm onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-ledger-bg pb-16 font-sans">
      
      {/* Top Quiet Header */}
      <header className="border-b border-ledger-border/60 bg-white/60 backdrop-blur-sm sticky top-0 z-10 py-4 mb-8 animate-slide-in">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo and Brand */}
          <div className="flex items-center gap-2.5">
            <BookOpen size={20} className="text-ledger-gold" />
            <div>
              <span className="text-base font-serif font-bold text-ledger-text tracking-wide">Ledger</span>
              <span className="hidden sm:inline-block text-[11px] text-ledger-muted font-medium ml-3 uppercase tracking-wider">
                Personal Money Journal
              </span>
            </div>
          </div>

          {/* User Profile & Actions */}
          <div className="flex items-center gap-4">
            <div className="text-xs text-ledger-muted font-medium">
              Journal: <span className="text-ledger-text font-bold uppercase tracking-wider">{username}</span>
            </div>
            
            <div className="flex items-center gap-1 border-l border-ledger-border/80 pl-3">
              <button 
                onClick={loadTransactions}
                className="p-2 text-ledger-muted hover:text-ledger-text hover:bg-ledger-bg rounded-lg transition-colors cursor-pointer"
                title="Sync Ledger"
                aria-label="Sync Ledger"
              >
                <RefreshCw size={15} className={loading ? 'animate-spin text-ledger-gold' : ''} />
              </button>
              
              <button 
                onClick={handleSignOut}
                className="p-2 text-ledger-muted hover:text-ledger-expense hover:bg-ledger-bg rounded-lg transition-colors cursor-pointer"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={15} />
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 space-y-6">
        
        {/* Error Display */}
        {error && (
          <div className="bg-ledger-expense/5 border border-ledger-expense/25 text-ledger-expense p-4 rounded-xl flex items-start gap-3 text-sm animate-slide-in">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-semibold">Synchronization Issue: </span>
              <span>{error}</span>
            </div>
            <button 
              onClick={() => setError(null)}
              className="text-ledger-muted hover:text-ledger-expense text-xs underline font-medium cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Balance Header Summary */}
        <BalanceHeader transactions={transactions} />

        {loading && transactions.length === 0 ? (
          /* Loading State */
          <div className="flex flex-col items-center justify-center py-24 gap-3 bg-white border border-ledger-border rounded-xl shadow-warm">
            <div className="spinner" />
            <p className="text-sm font-serif italic text-ledger-muted">Opening ledger book...</p>
          </div>
        ) : (
          /* Main Layout Grid */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Sidebar Column: Form & Category breakdown */}
            <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24 animate-slide-in">
              <TransactionForm
                onSubmit={handleFormSubmit}
                editingTransaction={editingTransaction}
                onCancelEdit={handleCancelEdit}
              />
              <CategoryBreakdown transactions={transactions} />
            </div>

            {/* List Column: Transaction list */}
            <div className="lg:col-span-2 animate-slide-in">
              <TransactionList
                transactions={transactions}
                onEdit={handleEditSelect}
                onDelete={handleDeleteTransaction}
              />
            </div>

          </div>
        )}
      </main>
    </div>
  );
}
