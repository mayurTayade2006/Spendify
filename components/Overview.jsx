
import { useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';
import { Edit2, AlertCircle } from 'lucide-react';
import { COLOR_PALETTE } from '../types';

export const Overview = ({ transactions, categories, budget, onEditBudget }) => {
  const { 
    totalSpent, 
    remainingBudget, 
    topCategory, 
    todaysExpense,
    categoryData,
    monthlyData,
    categoryColors,
    budgetStatus // 'safe', 'warning', 'danger'
  } = useMemo(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    let spent = 0;
    let today = 0;
    const catTotals = {};
    
    // Create a lookup for colors based on current category list
    const colors = {};
    categories.forEach(c => {
      colors[c.name] = c.color;
    });

    // Monthly data
    const monthsMap = new Map();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    monthNames.forEach(m => monthsMap.set(m, 0));

    transactions.forEach(t => {
      if (t.type === 'expense') {
        spent += t.amount;
        catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
        
        if (t.date === todayStr) {
          today += t.amount;
        }
        
        const tDate = new Date(t.date);
        const mName = tDate.toLocaleString('en-US', { month: 'short' });
        
        if (monthsMap.has(mName)) {
           monthsMap.set(mName, (monthsMap.get(mName) || 0) + t.amount);
        }
      }
    });

    const catData = Object.entries(catTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const barData = Array.from(monthsMap.entries()).map(([name, value]) => ({
      name,
      amount: value
    }));

    const topCatName = catData.length > 0 ? catData[0].name : 'None';

    let status = 'safe';
    if (budget > 0) {
      const percentage = (spent / budget) * 100;
      if (percentage >= 100) status = 'danger';
      else if (percentage >= 80) status = 'warning';
    }

    return {
      totalSpent: spent,
      remainingBudget: Math.max(0, budget - spent),
      topCategory: topCatName,
      todaysExpense: today,
      categoryData: catData,
      monthlyData: barData,
      categoryColors: colors,
      budgetStatus: status
    };
  }, [transactions, budget, categories]);

  // Generate chart colors from the user's category settings
  // We just reuse the COLOR_PALETTE for bar chart cycling if needed, 
  // or specific category colors for the pie chart.
  const BAR_CHART_COLORS = COLOR_PALETTE;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold text-slate-800">Dashboard</h2>
        {budget === 0 && (
          <button 
            onClick={onEditBudget}
            className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-indigo-200 transition-colors"
          >
            Set Monthly Budget
          </button>
        )}
      </div>

      {/* Budget Alerts */}
      {budget > 0 && budgetStatus !== 'safe' && (
        <div className={`p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
          budgetStatus === 'danger' ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
        }`}>
          {budgetStatus === 'danger' ? <AlertCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <div className="flex-1">
            <p className="text-sm font-bold">
              {budgetStatus === 'danger' 
                ? "Budget Exceeded!" 
                : "Budget Warning!"}
            </p>
            <p className="text-xs opacity-90">
              {budgetStatus === 'danger' 
                ? `You have spent $${(totalSpent - budget).toLocaleString()} more than your monthly limit.` 
                : `You have used ${((totalSpent / budget) * 100).toFixed(0)}% of your monthly budget.`}
            </p>
          </div>
          <button onClick={onEditBudget} className="text-xs font-bold underline hover:opacity-80">Adjust Budget</button>
        </div>
      )}

      {/* Cards Row - Pastel Colors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Spent - Orange */}
        <div className="bg-[#FBBF24] p-6 rounded-2xl shadow-sm flex flex-col justify-center h-32">
          <p className="text-white/90 text-lg font-medium">Total Spent</p>
          <h3 className="text-3xl font-bold text-white mt-1">${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
        </div>

        {/* Remaining Budget - Light Blue */}
        <div className="bg-[#93C5FD] p-6 rounded-2xl shadow-sm flex flex-col justify-center h-32 relative group">
          <div className="flex justify-between items-start">
             <p className="text-white/90 text-lg font-medium">Remaining Budget</p>
             <button 
              onClick={onEditBudget} 
              className="opacity-50 group-hover:opacity-100 transition-opacity text-white hover:bg-white/20 p-1 rounded-md"
              title="Edit Budget"
             >
                <Edit2 className="w-4 h-4" />
             </button>
          </div>
          <h3 className="text-3xl font-bold text-white mt-1">
            ${remainingBudget.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </h3>
          {budget > 0 && (
             <p className="text-white/70 text-xs mt-1">of ${budget.toLocaleString()} budget</p>
          )}
        </div>

        {/* Top Category - Light Purple */}
        <div className="bg-[#D8B4FE] p-6 rounded-2xl shadow-sm flex flex-col justify-center h-32">
          <p className="text-white/90 text-lg font-medium">Top Category</p>
          <h3 className="text-3xl font-bold text-white mt-1 truncate">{topCategory}</h3>
        </div>

        {/* Today's Expense - Light Pink */}
        <div className="bg-[#FDA4AF] p-6 rounded-2xl shadow-sm flex flex-col justify-center h-32">
          <p className="text-white/90 text-lg font-medium">Today&apos;s Expense</p>
          <h3 className="text-3xl font-bold text-white mt-1">${todaysExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Expenses by Category (Pie) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-medium text-slate-800 mb-8">Expenses by Category</h3>
          <div className="h-[250px] w-full flex items-center">
            <div className="w-1/2 h-full">
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={0}
                      dataKey="value"
                      stroke="none"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={categoryColors[entry.name] || '#94a3b8'} 
                        />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      formatter={(value) => `$${value.toFixed(2)}`}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                  No data available
                </div>
              )}
            </div>
            {/* Custom Legend */}
            <div className="w-1/2 pl-8 space-y-3 overflow-y-auto max-h-[200px]">
               {categoryData.map((entry) => (
                 <div key={entry.name} className="flex items-center gap-3">
                   <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: categoryColors[entry.name] || '#94a3b8' }}
                   />
                   <span className="text-slate-600 text-sm">{entry.name}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Monthly Spending (Bar) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-medium text-slate-800 mb-8">Monthly Spending</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={0} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <RechartsTooltip
                  cursor={{ fill: 'transparent' }}
                  formatter={(value) => [`$${value}`, 'Spent']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="amount" 
                  radius={[4, 4, 4, 4]} 
                  barSize={32}
                >
                  {monthlyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={BAR_CHART_COLORS[index % BAR_CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
