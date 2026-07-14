import React from 'react';

const COLORS = [
  'bg-ledger-expense', // Muted brick-red
  'bg-ledger-gold',    // Accent gold
  'bg-ledger-muted',   // Muted charcoal-brown
  'bg-ledger-income',  // Sage green (used as secondary contrast)
  'bg-[rgba(176,85,61,0.7)]',
  'bg-[rgba(201,160,92,0.7)]',
  'bg-[rgba(95,122,95,0.7)]',
];

export default function CategoryBreakdown({ transactions = [] }) {
  // Filter for expenses
  const expenses = transactions.filter(t => t.type === 'expense');
  
  // Calculate total expense
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  // Group by category
  const categoryMap = {};
  expenses.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  // Convert to array and sort descending by amount
  const breakdown = Object.keys(categoryMap).map((cat, idx) => {
    const amount = categoryMap[cat];
    const percentage = totalExpense > 0 ? (amount / totalExpense) * 100 : 0;
    return {
      category: cat,
      amount,
      percentage,
      colorClass: COLORS[idx % COLORS.length]
    };
  }).sort((a, b) => b.amount - a.amount);

  return (
    <div className="bg-white border border-ledger-border rounded-xl p-6 shadow-warm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-ledger-muted border-b border-ledger-border pb-3 mb-4">
        Spending Breakdown
      </h2>

      {expenses.length === 0 ? (
        <div className="py-8 text-center text-xs font-serif italic text-ledger-muted/70">
          No spending records found.
        </div>
      ) : (
        <div className="space-y-4">
          {breakdown.map((item) => (
            <div key={item.category} className="space-y-1.5">
              {/* Category label and numeric value */}
              <div className="flex justify-between text-xs font-medium text-ledger-text">
                <span className="truncate pr-2">{item.category}</span>
                <span className="font-mono tabular-nums shrink-0">
                  ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  <span className="text-[10px] text-ledger-muted ml-1 font-sans">
                    ({item.percentage.toFixed(0)}%)
                  </span>
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-ledger-bg rounded-full overflow-hidden border border-ledger-border/30">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${item.colorClass}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
          
          {/* Total display inside Breakdown */}
          <div className="border-t border-ledger-border/60 pt-3 mt-4 flex justify-between items-center text-xs font-semibold text-ledger-muted uppercase">
            <span>Total Spending</span>
            <span className="font-mono text-ledger-expense text-sm font-bold tabular-nums">
              ${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
