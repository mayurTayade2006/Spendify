import { useState } from 'react';
import { Sparkles, Lightbulb, AlertTriangle } from 'lucide-react';
import { api } from '../services/api';

export const AIInsights = ({ transactions }) => {
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (transactions.length === 0) return;
    setLoading(true);
    try {
      const result = await api.getFinancialInsights(transactions);
      setInsight(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            Nova : Your Financial Advisor
          </h3>
          <button
            onClick={handleAnalyze}
            disabled={loading || transactions.length === 0}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-sm font-medium transition-colors disabled:opacity-50 border border-white/10"
          >
            {loading ? 'Analyzing...' : 'Generate Insights'}
          </button>
        </div>

        {!insight && !loading && (
          <p className="text-indigo-100 text-sm">
            Click &quot;Generate Insights&quot; to let Nova AI analyze your spending habits, suggest savings, and flag unusual expenses.
          </p>
        )}

        {insight && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/10">
              <p className="text-sm leading-relaxed">{insight.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-500/20 backdrop-blur-md rounded-lg p-4 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2 text-emerald-200">
                  <Lightbulb className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Smart Tip</span>
                </div>
                <p className="text-sm">{insight.savingsTip}</p>
              </div>

              {insight.unusualSpending.length > 0 && (
                <div className="bg-rose-500/20 backdrop-blur-md rounded-lg p-4 border border-rose-500/20">
                   <div className="flex items-center gap-2 mb-2 text-rose-200">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Watch Out</span>
                  </div>
                  <ul className="text-sm list-disc list-inside space-y-1 opacity-90">
                    {insight.unusualSpending.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
