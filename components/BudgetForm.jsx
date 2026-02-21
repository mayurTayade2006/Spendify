
import { useState } from 'react';
import { Save } from 'lucide-react';

export const BudgetForm = ({ currentBudget, onSave, onCancel }) => {
  const [amount, setAmount] = useState(currentBudget > 0 ? currentBudget.toString() : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!isNaN(val) && val >= 0) {
      onSave(val);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Monthly Budget Amount</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full pl-7 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
            placeholder="Ex: 3000.00"
            autoFocus
            required
          />
        </div>
        <p className="text-xs text-slate-500">Set your target spending limit for the month.</p>
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Budget
        </button>
      </div>
    </form>
  );
};
