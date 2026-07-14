import React, { useState } from 'react';
import TransactionRow from './TransactionRow';
import { Filter, Calendar, ListFilter } from 'lucide-react';

export default function TransactionList({ transactions = [], onEdit, onDelete }) {
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Dynamically extract unique categories from ALL transactions
  const uniqueCategories = Array.from(
    new Set(transactions.map(t => t.category))
  ).sort();

  // Apply filters
  const filteredTransactions = transactions.filter(t => {
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchesType && matchesCategory;
  });

  return (
    <div className="space-y-4">
      
      {/* Filter and Control Bar */}
      <div className="bg-white border border-ledger-border rounded-xl p-4 shadow-warm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        
        {/* Type filters (Tabs style) */}
        <div className="flex items-center gap-1 bg-ledger-bg p-1 rounded-lg border border-ledger-border/40 w-fit shrink-0">
          <button
            onClick={() => setTypeFilter('all')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 cursor-pointer ${
              typeFilter === 'all'
                ? 'bg-white text-ledger-text shadow-sm ring-1 ring-black/5'
                : 'text-ledger-muted hover:text-ledger-text'
            }`}
          >
            All Entries
          </button>
          <button
            onClick={() => setTypeFilter('income')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 cursor-pointer ${
              typeFilter === 'income'
                ? 'bg-white text-ledger-income shadow-sm ring-1 ring-black/5'
                : 'text-ledger-muted hover:text-ledger-text'
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setTypeFilter('expense')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 cursor-pointer ${
              typeFilter === 'expense'
                ? 'bg-white text-ledger-expense shadow-sm ring-1 ring-black/5'
                : 'text-ledger-muted hover:text-ledger-text'
            }`}
          >
            Expenses
          </button>
        </div>

        {/* Category filter dropdown */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <ListFilter size={14} className="text-ledger-muted shrink-0" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs bg-ledger-bg border-ledger-border/40 py-1.5 px-3 rounded-lg focus:border-ledger-gold focus:ring-1 focus:ring-ledger-gold w-full sm:w-48 cursor-pointer"
          >
            <option value="all">All Categories</option>
            {uniqueCategories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Ledger Book Outer Container */}
      <div className="bg-white border border-ledger-border rounded-xl shadow-warm overflow-hidden">
        
        {/* Ledger Header Row */}
        <div className="bg-ledger-bg/40 border-b border-ledger-border px-4 py-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-ledger-muted">
          <div className="flex items-center gap-4">
            <span className="w-24 shrink-0">Date</span>
            <span>Details</span>
          </div>
          <span>Amount</span>
        </div>

        {/* Transaction Rows */}
        {filteredTransactions.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-serif italic text-ledger-muted/80">
              {transactions.length === 0 
                ? 'No transactions yet — add your first entry to begin.' 
                : 'No entries match your selected filter.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-ledger-border/60">
            {filteredTransactions.map(transaction => (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
