import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    let startTimestamp = null;
    const startVal = displayValue;
    const endVal = value;
    const duration = 300; // 300ms count-up duration

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Cubic ease-out curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentVal = startVal + (endVal - startVal) * easeProgress;
      setDisplayValue(currentVal);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endVal);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  // Format helper
  const formatted = displayValue.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return <span>{formatted}</span>;
};

export default function BalanceHeader({ transactions = [] }) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const isNegative = balance < 0;

  return (
    <div className="bg-white border border-ledger-border rounded-xl p-6 md:p-8 shadow-warm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Total Balance Panel */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-ledger-muted text-sm font-medium tracking-wide uppercase">
            <Wallet size={16} className="text-ledger-gold" />
            <span>Journal Balance</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-ledger-muted font-serif text-3xl font-light">
              {isNegative ? '− $' : '$'}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-ledger-text tracking-tight inline-block border-b-4 border-double border-ledger-gold pb-1 transition-colors duration-300">
              <AnimatedNumber value={Math.abs(balance)} />
            </h1>
          </div>
        </div>

        {/* Totals Breakdown */}
        <div className="grid grid-cols-2 gap-4 md:gap-8 border-t md:border-t-0 md:border-l border-ledger-border pt-6 md:pt-0 md:pl-8">
          
          {/* Income summary */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-ledger-muted text-xs font-medium tracking-wide uppercase">
              <div className="w-2 h-2 rounded-full bg-ledger-income" />
              <span>Total Income</span>
            </div>
            <div className="mt-1 flex items-center gap-1 font-serif text-xl font-semibold text-ledger-income">
              <ArrowUpRight size={18} />
              <span>$</span>
              <AnimatedNumber value={totalIncome} />
            </div>
          </div>

          {/* Expenses summary */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-ledger-muted text-xs font-medium tracking-wide uppercase">
              <div className="w-2 h-2 rounded-full bg-ledger-expense" />
              <span>Total Expenses</span>
            </div>
            <div className="mt-1 flex items-center gap-1 font-serif text-xl font-semibold text-ledger-expense">
              <ArrowDownRight size={18} />
              <span>$</span>
              <AnimatedNumber value={totalExpense} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
