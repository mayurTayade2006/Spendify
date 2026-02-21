
import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_CATEGORIES } from './types';
import { Overview } from './components/Overview';
import { ExpenseForm } from './components/ExpenseForm';
import { TransactionList } from './components/TransactionList';
import { AIInsights } from './components/AIInsights';
import { Navbar } from './components/Navbar';
import { Auth } from './components/Auth';
import { Modal } from './components/Modal';
import { BudgetForm } from './components/BudgetForm';
import { CategoryManager } from './components/CategoryManager';
import { AIChat } from './components/AIChat';
import { api } from './services/api';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState(''); 
  const [activeView, setActiveView] = useState('dashboard');
  
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [budget, setBudget] = useState(0);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const data = await api.getData();
      setTransactions(data.transactions);
      setCategories(data.categories.length > 0 ? data.categories : DEFAULT_CATEGORIES);
      setBudget(data.budget);
    } catch (error) {
      console.error("Error fetching data", error);
      // If auth error, logout
      handleLogout();
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Check for token on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedName = localStorage.getItem('userName');
    if (token && savedName) {
      setUserName(savedName);
      setIsLoggedIn(true);
      fetchData();
    } else {
      setIsLoading(false);
    }
  }, [fetchData]);

  const handleAddTransaction = async (newTx) => {
    try {
      const savedTx = await api.addTransaction(newTx);
      setTransactions(prev => [...prev, savedTx]);
    } catch (error) {
      console.error("Failed to add transaction", error);
      alert("Failed to add transaction. Is the backend running?");
    }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      await api.deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error("Failed to delete transaction", error);
    }
  };

  const handleAddCategory = async (newCat) => {
    try {
      const savedCat = await api.addCategory(newCat);
      setCategories(prev => [...prev, savedCat]);
    } catch (error) {
      console.error("Failed to add category", error);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await api.deleteCategory(id);
      setCategories(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      console.error("Failed to delete category", error);
    }
  };

  const handleSaveBudget = async (amount) => {
    try {
      await api.updateBudget(amount);
      setBudget(amount);
      setIsBudgetModalOpen(false);
    } catch (error) {
      console.error("Failed to update budget", error);
    }
  };

  const handleLogin = async (name, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userName', name);
    setUserName(name);
    setIsLoggedIn(true);
    fetchData();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
    setTransactions([]);
    setCategories(DEFAULT_CATEGORIES);
    setBudget(0);
  };

  if (!isLoggedIn) {
    return <Auth onLoginSuccess={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Navbar 
        activeView={activeView} 
        onChangeView={setActiveView} 
        userName={userName}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 max-w-7xl mx-auto w-full p-8 space-y-10 flex flex-col">

        <div className="flex-1">
          {isLoading ? (
            <div className="text-center py-20 text-slate-500">Loading data...</div>
          ) : (
            <>
              {activeView === 'dashboard' && (
                <>
                  <Overview 
                    transactions={transactions} 
                    budget={budget}
                    onEditBudget={() => setIsBudgetModalOpen(true)}
                    categories={categories}
                  />
                  
                  <div className="space-y-6 mt-10">
                    <AIInsights transactions={transactions} />
                    <TransactionList 
                      transactions={transactions} 
                      onDelete={handleDeleteTransaction} 
                      onAddClick={() => setIsAddModalOpen(true)}
                    />
                  </div>
                </>
              )}

              {activeView === 'expenses' && (
                <TransactionList 
                    transactions={transactions} 
                    onDelete={handleDeleteTransaction} 
                    onAddClick={() => setIsAddModalOpen(true)}
                  />
              )}

              {activeView === 'categories' && (
                <CategoryManager 
                  categories={categories}
                  onAddCategory={handleAddCategory}
                  onDeleteCategory={handleDeleteCategory}
                />
              )}
            </>
          )}
        </div>

        <footer className="mt-12 py-6 border-t border-slate-200 text-center text-slate-400 text-sm font-medium">
          Made by Mayur Tayade
        </footer>
      </main>

      <AIChat transactions={transactions} />

      {/* Add Expense Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Expense"
      >
        <ExpenseForm 
          categories={categories}
          onAddTransaction={handleAddTransaction} 
          onSuccess={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Set Budget Modal */}
      <Modal 
        isOpen={isBudgetModalOpen} 
        onClose={() => setIsBudgetModalOpen(false)}
        title="Set Monthly Budget"
      >
        <BudgetForm 
          currentBudget={budget}
          onSave={handleSaveBudget}
          onCancel={() => setIsBudgetModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default App;
