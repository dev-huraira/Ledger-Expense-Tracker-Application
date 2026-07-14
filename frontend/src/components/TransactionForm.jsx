import React, { useState, useEffect } from 'react';
import { PlusCircle, Save, X, Plus } from 'lucide-react';

const INCOME_CATEGORIES = ['Salary', 'Investments', 'Freelance', 'Gifts', 'Refunds'];
const EXPENSE_CATEGORIES = ['Groceries', 'Housing', 'Utilities', 'Dining Out', 'Transport', 'Leisure', 'Healthcare', 'Shopping'];

export default function TransactionForm({ onSubmit, editingTransaction, onCancelEdit }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');

  // Pre-populate when entering Edit Mode
  useEffect(() => {
    if (editingTransaction) {
      setDescription(editingTransaction.description);
      setAmount(editingTransaction.amount.toString());
      setType(editingTransaction.type);
      setDate(new Date(editingTransaction.date).toISOString().split('T')[0]);

      const categories = editingTransaction.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
      if (categories.includes(editingTransaction.category)) {
        setCategory(editingTransaction.category);
        setShowCustomInput(false);
      } else {
        setCategory('Custom');
        setCustomCategory(editingTransaction.category);
        setShowCustomInput(true);
      }
      setError('');
    } else {
      resetForm();
    }
  }, [editingTransaction]);

  // Adjust categories when Type changes
  useEffect(() => {
    if (!editingTransaction) {
      setCategory('');
      setCustomCategory('');
      setShowCustomInput(false);
    }
  }, [type, editingTransaction]);

  const resetForm = () => {
    setDescription('');
    setAmount('');
    setType('expense');
    setCategory('');
    setCustomCategory('');
    setShowCustomInput(false);
    setDate(new Date().toISOString().split('T')[0]);
    setError('');
  };

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setCategory(val);
    if (val === 'Custom') {
      setShowCustomInput(true);
    } else {
      setShowCustomInput(false);
      setCustomCategory('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Please enter a description.');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount greater than 0.');
      return;
    }
    const finalCategory = showCustomInput ? customCategory.trim() : category;
    if (!finalCategory) {
      setError('Please select or write a category.');
      return;
    }
    if (!date) {
      setError('Please select a date.');
      return;
    }

    const payload = {
      description: description.trim(),
      amount: parseFloat(amount),
      type,
      category: finalCategory,
      date: new Date(date).toISOString()
    };

    onSubmit(payload);
    if (!editingTransaction) {
      resetForm();
    }
  };

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div className="bg-white border border-ledger-border rounded-xl p-6 shadow-warm transition-all duration-300">
      <div className="flex items-center justify-between border-b border-ledger-border pb-4 mb-4">
        <h2 className="text-lg font-serif font-semibold text-ledger-text">
          {editingTransaction ? 'Edit Entry' : 'New Entry'}
        </h2>
        {editingTransaction && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-ledger-muted hover:text-ledger-expense p-1 transition-colors"
            title="Cancel Edit"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-xs text-ledger-expense bg-ledger-expense/5 border border-ledger-expense/25 px-3 py-2 rounded">
            {error}
          </div>
        )}

        {/* Type Selector (Tabs) */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-2">
            Transaction Type
          </label>
          <div className="grid grid-cols-2 gap-2 bg-ledger-bg p-1 rounded-lg border border-ledger-border/40">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`py-1.5 text-sm font-medium rounded-md transition-all duration-150 ${
                type === 'expense'
                  ? 'bg-white text-ledger-expense shadow-sm ring-1 ring-black/5'
                  : 'text-ledger-muted hover:text-ledger-text'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`py-1.5 text-sm font-medium rounded-md transition-all duration-150 ${
                type === 'income'
                  ? 'bg-white text-ledger-income shadow-sm ring-1 ring-black/5'
                  : 'text-ledger-muted hover:text-ledger-text'
              }`}
            >
              Income
            </button>
          </div>
        </div>

        {/* Date Field */}
        <div>
          <label htmlFor="date" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full text-sm"
          />
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
            Description
          </label>
          <input
            type="text"
            id="description"
            placeholder="e.g. Weekly Groceries"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full text-sm"
          />
        </div>

        {/* Amount Field */}
        <div>
          <label htmlFor="amount" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
            Amount ($)
          </label>
          <input
            type="number"
            id="amount"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="w-full text-sm font-mono"
          />
        </div>

        {/* Category Field */}
        <div>
          <label htmlFor="category" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={handleCategoryChange}
            required
            className="w-full text-sm"
          >
            <option value="" disabled>Select category...</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="Custom">Custom Category...</option>
          </select>
        </div>

        {/* Custom Category Input */}
        {showCustomInput && (
          <div className="animate-slide-in">
            <label htmlFor="customCategory" className="block text-xs font-semibold uppercase tracking-wider text-ledger-muted mb-1">
              Custom Category Name
            </label>
            <input
              type="text"
              id="customCategory"
              placeholder="e.g. Taxes, Subscriptions"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              required
              className="w-full text-sm"
            />
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          className={`w-full flex items-center justify-center gap-2 mt-2 py-3 px-4 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer ${
            editingTransaction 
              ? 'bg-ledger-gold text-white hover:bg-ledger-gold/90 shadow-sm'
              : 'bg-ledger-text text-white hover:bg-ledger-text/90'
          }`}
        >
          {editingTransaction ? (
            <>
              <Save size={16} />
              <span>Update Line</span>
            </>
          ) : (
            <>
              <PlusCircle size={16} />
              <span>Add Transaction</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
