import { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const { token } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [budget, setBudget] = useState({ monthlyBudget: 0 });
  const [loadingFinance, setLoadingFinance] = useState(false);

  const authHeader = () => ({ headers: { Authorization: `Bearer ${token}` } });

  // EXPENSES
  const fetchExpenses = useCallback(async () => {
    if (!token) return;
    try {
      setLoadingFinance(true);
      const { data } = await axios.get('/api/expenses', authHeader());
      setExpenses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingFinance(false);
    }
  }, [token]);

  const addExpense = async (expenseData) => {
    const { data } = await axios.post('/api/expenses', expenseData, authHeader());
    setExpenses((prev) => [data, ...prev]);
    return data;
  };

  const updateExpense = async (id, expenseData) => {
    const { data } = await axios.put(`/api/expenses/${id}`, expenseData, authHeader());
    setExpenses((prev) => prev.map((e) => (e._id === id ? data : e)));
    return data;
  };

  const deleteExpense = async (id) => {
    await axios.delete(`/api/expenses/${id}`, authHeader());
    setExpenses((prev) => prev.filter((e) => e._id !== id));
  };

  // INCOME
  const fetchIncome = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await axios.get('/api/income', authHeader());
      setIncome(data);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  const addIncome = async (incomeData) => {
    const { data } = await axios.post('/api/income', incomeData, authHeader());
    setIncome((prev) => [data, ...prev]);
    return data;
  };

  const updateIncome = async (id, incomeData) => {
    const { data } = await axios.put(`/api/income/${id}`, incomeData, authHeader());
    setIncome((prev) => prev.map((i) => (i._id === id ? data : i)));
    return data;
  };

  const deleteIncome = async (id) => {
    await axios.delete(`/api/income/${id}`, authHeader());
    setIncome((prev) => prev.filter((i) => i._id !== id));
  };

  // BUDGET
  const fetchBudget = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await axios.get('/api/budget', authHeader());
      setBudget(data);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  const updateBudget = async (monthlyBudget) => {
    const { data } = await axios.post('/api/budget', { monthlyBudget }, authHeader());
    setBudget(data);
    return data;
  };

  // Computed values
  const totalIncome = income.reduce((sum, i) => sum + i.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpenses;
  const remaining = (budget?.monthlyBudget || 0) - totalExpenses;

  return (
    <FinanceContext.Provider value={{
      expenses, income, budget, loadingFinance,
      totalIncome, totalExpenses, balance, remaining,
      fetchExpenses, addExpense, updateExpense, deleteExpense,
      fetchIncome, addIncome, updateIncome, deleteIncome,
      fetchBudget, updateBudget,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
