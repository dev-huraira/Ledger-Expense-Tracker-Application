import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';

export default function TransactionRow({ transaction, onEdit, onDelete }) {
  const { id, description, amount, type, category, date } = transaction;

  // Format date helper: "Jul 14, 2026"
  const formatDate = (dateString) => {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC' // Keep date exact to what user saved without timezone shifts
    });
  };

  const isIncome = type === 'income';

  return (
    <div 
      className={`group flex items-center justify-between py-3.5 px-4 bg-white hover:bg-ledger-bg/40 border-b border-ledger-border last:border-b-0 transition-colors duration-200 animate-slide-in ${
        isIncome ? 'border-l-4 border-l-ledger-income' : 'border-l-4 border-l-ledger-expense'
      }`}
    >
      {/* Left side: Date, Description, Category Tag */}
      <div className="flex items-center gap-4 min-w-0 mr-4">
        {/* Date column (fixed width) */}
        <span className="text-xs text-ledger-muted font-medium w-24 shrink-0">
          {formatDate(date)}
        </span>
        
        {/* Description & Category */}
        <div className="min-w-0 flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
          <span className="text-sm font-medium text-ledger-text truncate">
            {description}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-ledger-bg text-ledger-muted border border-ledger-border/40 w-fit">
            {category}
          </span>
        </div>
      </div>

      {/* Right side: Actions (on hover) & Amount */}
      <div className="flex items-center gap-4 shrink-0">
        
        {/* Action buttons - fade in on row hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(transaction)}
            className="p-1 text-ledger-muted hover:text-ledger-gold rounded hover:bg-ledger-bg transition-colors cursor-pointer"
            title="Edit line"
          >
            <Edit3 size={15} />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-1 text-ledger-muted hover:text-ledger-expense rounded hover:bg-ledger-bg transition-colors cursor-pointer"
            title="Delete line"
          >
            <Trash2 size={15} />
          </button>
        </div>

        {/* Amount */}
        <span 
          className={`text-sm font-semibold font-mono tracking-tight tabular-nums ${
            isIncome ? 'text-ledger-income' : 'text-ledger-expense'
          }`}
        >
          {isIncome ? '+' : '−'} ${amount.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </span>

      </div>
    </div>
  );
}
