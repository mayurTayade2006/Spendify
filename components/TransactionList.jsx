import { Trash2, Plus } from 'lucide-react';

export const TransactionList = ({ transactions, onDelete, onAddClick }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Recent Expenses</h2>
        <button 
          onClick={onAddClick}
          className="flex items-center gap-2 bg-[#5ABCB9] hover:bg-[#4aa8a6] text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Expense
        </button>
      </div>

      <div className="bg-white rounded-none md:rounded-2xl overflow-hidden shadow-sm border border-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-4 text-sm font-medium text-slate-500">Date</th>
                <th className="px-8 py-4 text-sm font-medium text-slate-500">Description</th>
                <th className="px-8 py-4 text-sm font-medium text-slate-500">Category</th>
                <th className="px-8 py-4 text-sm font-medium text-slate-500">Amount</th>
                <th className="px-8 py-4 text-sm font-medium text-slate-500 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center text-slate-400">
                    No transactions yet.
                  </td>
                </tr>
              ) : (
                transactions.slice().reverse().map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5 text-slate-600 text-sm">
                      {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-5 text-slate-800 font-medium text-sm">
                      {t.description}
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-slate-600 text-sm">
                        {t.category}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-800 font-medium text-sm">
                      $ {t.amount}
                    </td>
                    <td className="px-8 py-5 text-center">
                      <button 
                        onClick={() => onDelete(t.id)}
                        className="text-slate-300 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
