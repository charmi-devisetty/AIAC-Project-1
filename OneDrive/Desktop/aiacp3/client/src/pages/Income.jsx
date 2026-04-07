import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { useFinance } from '../context/FinanceContext';
import Layout from '../components/Layout';
import { formatCurrency } from '../utils/currency';

const emptyForm = { source: '', amount: '', date: '' };

const Income = () => {
  const { income, fetchIncome, addIncome, updateIncome, deleteIncome } = useFinance();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchIncome(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.source || !form.amount || !form.date) {
      toast.error('Please fill all fields');
      return;
    }
    try {
      setSubmitting(true);
      if (editId) {
        await updateIncome(editId, { ...form, amount: Number(form.amount) });
        toast.success('Income updated ✅');
        setEditId(null);
      } else {
        await addIncome({ ...form, amount: Number(form.amount) });
        toast.success('Income added 💰');
      }
      setForm(emptyForm);
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (inc) => {
    setForm({
      source: inc.source,
      amount: inc.amount,
      date: new Date(inc.date).toISOString().split('T')[0],
    });
    setEditId(inc._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this income record?')) return;
    try {
      await deleteIncome(id);
      toast.success('Income deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const totalIncome = income.reduce((s, i) => s + i.amount, 0);

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a' }}>💰 Income</h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Track all your income sources</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }}
          className="btn-primary"
          id="add-income-btn"
        >{showForm ? '✕ Cancel' : '+ Add Income'}</button>
      </div>

      {/* Total Income Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{
          marginBottom: '24px',
          background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(13,148,136,0.05))',
          border: '1px solid rgba(34,197,94,0.2)',
        }}
      >
        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '6px', fontWeight: '600' }}>Total Income</div>
        <div style={{ fontSize: '36px', fontWeight: '900', color: '#22c55e' }}>{formatCurrency(totalIncome)}</div>
        <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{income.length} income records</div>
      </motion.div>

      {/* Add/Edit form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden', marginBottom: '24px' }}
          >
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>
                {editId ? '✏️ Edit Income' : '➕ New Income'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Source</label>
                    <input className="input-dark" name="source" id="income-source" placeholder="e.g. Salary, Freelance" value={form.source} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', color: '#64748b', display: 'block', marginBottom: '6px', fontWeight: '600' }}>Amount (₹)</label>
                    <input className="input-dark" name="amount" id="income-amount" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Date</label>
                    <input className="input-dark" name="date" id="income-date" type="date" value={form.date} onChange={handleChange} />
                  </div>
                </div>
                <button type="submit" className="btn-primary" id="income-submit-btn" disabled={submitting} style={{ opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? 'Saving...' : editId ? 'Update Income' : 'Add Income'}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Income list */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        {income.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>💰</div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>No income records found</div>
            <div style={{ fontSize: '14px', marginTop: '6px' }}>Add your first income source to get started</div>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {income.map((inc) => (
                <motion.tr
                  key={inc._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  layout
                >
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '32px', height: '32px', borderRadius: '8px',
                        background: 'rgba(34,197,94,0.15)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', fontSize: '14px',
                      }}>💰</div>
                      <span style={{ fontWeight: '600', color: '#0f172a' }}>{inc.source}</span>
                    </div>
                  </td>
                  <td>{new Date(inc.date).toLocaleDateString()}</td>
                  <td style={{ color: '#22c55e', fontWeight: '700' }}>{formatCurrency(inc.amount)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-edit" onClick={() => handleEdit(inc)}>✏️ Edit</button>
                      <button className="btn-danger" onClick={() => handleDelete(inc._id)}>🗑️ Delete</button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
};

export default Income;
