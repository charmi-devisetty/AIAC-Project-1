import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useFinance } from '../context/FinanceContext';
import Layout from '../components/Layout';
import { formatCurrency } from '../utils/currency';

const Budget = () => {
  const {
    budget, expenses, totalExpenses,
    fetchBudget, fetchExpenses, updateBudget,
  } = useFinance();
  const [budgetInput, setBudgetInput] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchBudget();
    fetchExpenses();
  }, []);

  useEffect(() => {
    if (budget?.monthlyBudget) {
      setBudgetInput(budget.monthlyBudget);
    }
  }, [budget]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!budgetInput || isNaN(budgetInput) || Number(budgetInput) < 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }
    try {
      setSaving(true);
      await updateBudget(Number(budgetInput));
      toast.success('Budget updated 🎯');
    } catch {
      toast.error('Failed to update budget');
    } finally {
      setSaving(false);
    }
  };

  const monthly = budget?.monthlyBudget || 0;
  const usedPct = monthly ? Math.min((totalExpenses / monthly) * 100, 100) : 0;
  const remaining = Math.max(monthly - totalExpenses, 0);
  const overspent = totalExpenses > monthly && monthly > 0;

  // Category breakdown
  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];
  const catColors = { Food: '#f97316', Travel: '#0ea5e9', Shopping: '#8b5cf6', Bills: '#ef4444', Other: '#cbd5e1' };

  return (
    <Layout>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a' }}>🎯 Budget</h1>
        <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Set and track your monthly budget goals</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Set Budget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
          style={{ padding: '28px' }}
        >
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>💡 Set Monthly Budget</h3>
          <form onSubmit={handleSave}>
            <label style={{ fontSize: '13px', color: '#64748b', display: 'block', marginBottom: '8px', fontWeight: '600' }}>
              Monthly Budget Amount (₹)
            </label>
            <input
              className="input-dark"
              type="number"
              id="budget-input"
              min="0"
              placeholder="e.g. 3000"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}
            />
            <button type="submit" className="btn-primary" id="budget-save-btn" disabled={saving} style={{ width: '100%', padding: '12px', opacity: saving ? 0.7 : 1 }}>
              {saving ? 'Saving...' : '💾 Save Budget'}
            </button>
          </form>
        </motion.div>

        {/* Budget overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
          style={{ padding: '28px' }}
        >
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>📊 Budget Overview</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
            {[
              { label: 'Monthly Budget', val: monthly, color: '#7c3aed' },
              { label: 'Used', val: totalExpenses, color: overspent ? '#ef4444' : '#f97316' },
              { label: 'Remaining', val: remaining, color: '#22c55e' },
              { label: 'Usage %', val: `${usedPct.toFixed(1)}%`, color: overspent ? '#ef4444' : '#0ea5e9', isStr: true },
            ].map((item) => (
              <div key={item.label} style={{
                background: '#f9fafb',
                border: '1px solid #e2e8f0',
                borderRadius: '12px', padding: '16px',
              }}>
                <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px', fontWeight: '500' }}>{item.label}</div>
                <div style={{ fontSize: '22px', fontWeight: '800', color: item.color }}>
                  {item.isStr ? item.val : formatCurrency(item.val || 0)}
                </div>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>Budget Progress</span>
            <span style={{ fontSize: '13px', fontWeight: '600', color: overspent ? '#ef4444' : '#22c55e' }}>
              {overspent ? '⚠️ Over budget!' : `${(100 - usedPct).toFixed(1)}% remaining`}
            </span>
          </div>
          <div className="progress-bar" style={{ height: '14px' }}>
            <div className="progress-fill" style={{
              width: `${usedPct}%`,
              background: usedPct > 80
                ? 'linear-gradient(90deg, #f87171, #ef4444)'
                : 'linear-gradient(90deg, #7c3aed, #06b6d4)',
            }} />
          </div>
        </motion.div>
      </div>

      {/* Category breakdown */}
      {monthly > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
          style={{ padding: '28px', marginTop: '20px' }}
        >
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>📂 Spending by Category</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {categories.map((cat) => {
              const catTotal = expenses.filter((e) => e.category === cat).reduce((s, e) => s + e.amount, 0);
              const pct = monthly ? Math.min((catTotal / monthly) * 100, 100) : 0;
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>{cat}</span>
                    <span style={{ fontSize: '13px', color: catColors[cat], fontWeight: '700' }}>
                      {formatCurrency(catTotal)} ({pct.toFixed(1)}%)
                    </span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '100px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${pct}%`, height: '100%',
                      background: catColors[cat],
                      borderRadius: '100px',
                      transition: 'width 0.6s ease',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </Layout>
  );
};

export default Budget;
