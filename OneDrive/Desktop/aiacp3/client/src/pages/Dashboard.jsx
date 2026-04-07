import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  ArcElement, Tooltip, Legend,
} from 'chart.js';
import { useFinance } from '../context/FinanceContext';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/currency';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const StatCard = ({ icon, label, value, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="glass-card-hover"
    style={{ padding: '24px' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '600', marginBottom: '8px' }}>{label}</div>
        <div style={{ fontSize: '28px', fontWeight: '800', color }}>{formatCurrency(value)}</div>
      </div>
      <div style={{
        width: '44px', height: '44px', borderRadius: '12px',
        background: `${color}20`, display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '20px',
      }}>{icon}</div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const {
    expenses, income, budget,
    totalIncome, totalExpenses, balance, remaining,
    fetchExpenses, fetchIncome, fetchBudget,
    loadingFinance,
  } = useFinance();

  useEffect(() => {
    fetchExpenses();
    fetchIncome();
    fetchBudget();
  }, []);

  // Last 7 days spending
  const last7Days = () => {
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      labels.push(label);
      const dayTotal = expenses
        .filter((e) => {
          const ed = new Date(e.date);
          return ed.toDateString() === d.toDateString();
        })
        .reduce((sum, e) => sum + e.amount, 0);
      data.push(dayTotal);
    }
    return { labels, data };
  };

  // Expenses by category
  const byCategory = () => {
    const cats = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];
    const totals = cats.map((cat) =>
      expenses.filter((e) => e.category === cat).reduce((s, e) => s + e.amount, 0)
    );
    return { cats, totals };
  };

  const { labels: barLabels, data: barData } = last7Days();
  const { cats, totals } = byCategory();

  const barChartData = {
    labels: barLabels,
    datasets: [{
      label: 'Spending (₹)',
      data: barData,
      backgroundColor: 'rgba(124, 58, 237, 0.8)',
      borderColor: '#7c3aed',
      borderWidth: 0,
      borderRadius: 6,
    }],
  };

  const pieChartData = {
    labels: cats,
    datasets: [{
      data: totals,
      backgroundColor: ['#f97316', '#0ea5e9', '#8b5cf6', '#ef4444', '#cbd5e1'],
      borderColor: '#ffffff',
      borderWidth: 2,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#64748b', font: { family: 'Inter' } } },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#0f172a',
        bodyColor: '#475569',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        callbacks: { label: (ctx) => ` ${formatCurrency(ctx.parsed.y)}` },
      },
    },
    scales: {
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
      y: { ticks: { color: '#94a3b8' }, grid: { color: '#f1f5f9' } },
    },
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#64748b', font: { family: 'Inter' }, padding: 16 },
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#0f172a',
        bodyColor: '#475569',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        callbacks: { label: (ctx) => ` ${formatCurrency(ctx.parsed)}` },
      },
    },
  };

  const budgetUsedPct = budget?.monthlyBudget
    ? Math.min((totalExpenses / budget.monthlyBudget) * 100, 100)
    : 0;

  return (
    <Layout>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ fontSize: '28px', fontWeight: '800', marginBottom: '6px' }}
        >
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]}! 👋
        </motion.h1>
        <p style={{ color: '#64748b', fontSize: '14px' }}>
          Here's your financial overview for today, {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {loadingFinance ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
          <div style={{ width: '36px', height: '36px', border: '3px solid rgba(124,58,237,0.2)', borderTopColor: '#7c3aed', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            <StatCard icon="💰" label="Total Income" value={totalIncome} color="#22c55e" delay={0} />
            <StatCard icon="💸" label="Total Expenses" value={totalExpenses} color="#ef4444" delay={0.1} />
            <StatCard icon="💎" label="Balance" value={balance} color="#06b6d4" delay={0.2} />
            <StatCard icon="🎯" label="Monthly Budget" value={budget?.monthlyBudget || 0} color="#7c3aed" delay={0.3} />
          </div>

          {/* Budget progress */}
          {budget?.monthlyBudget > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="glass-card"
              style={{ padding: '20px', marginBottom: '28px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Budget Usage</span>
                <span style={{ fontSize: '13px', color: budgetUsedPct > 80 ? '#ef4444' : '#22c55e', fontWeight: '600' }}>
                  {budgetUsedPct.toFixed(1)}% used
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{
                  width: `${budgetUsedPct}%`,
                  background: budgetUsedPct > 80
                    ? 'linear-gradient(90deg, #f87171, #ef4444)'
                    : 'linear-gradient(90deg, #7c3aed, #06b6d4)',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px', color: '#64748b' }}>
                <span>Spent: {formatCurrency(totalExpenses)}</span>
                <span>Remaining: {formatCurrency(Math.max(remaining, 0))}</span>
              </div>
            </motion.div>
          )}

          {/* Charts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card"
              style={{ padding: '24px' }}
            >
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>
                📈 Last 7 Days Spending
              </h3>
              {barData.every((d) => d === 0) ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>No expense data yet</div>
              ) : (
                <Bar data={barChartData} options={chartOptions} />
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-card"
              style={{ padding: '24px' }}
            >
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>
                🍩 Expenses by Category
              </h3>
              {totals.every((t) => t === 0) ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8' }}>No expense data yet</div>
              ) : (
                <Pie data={pieChartData} options={pieOptions} />
              )}
            </motion.div>
          </div>
        </>
      )}
    </Layout>
  );
};

export default Dashboard;
