import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';
import { useFinance } from '../context/FinanceContext';
import Layout from '../components/Layout';
import { formatCurrency } from '../utils/currency';

const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];

const categoryBadge = (cat) => {
  const map = {
    Food: 'badge badge-food', Travel: 'badge badge-travel',
    Shopping: 'badge badge-shopping', Bills: 'badge badge-bills', Other: 'badge badge-other',
  };
  return map[cat] || 'badge badge-other';
};

const emptyForm = { title: '', amount: '', category: 'Food', date: '' };

const Expenses = () => {
  const { expenses, fetchExpenses, addExpense, updateExpense, deleteExpense } = useFinance();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [filterCat, setFilterCat] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchExpenses(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) {
      toast.error('Please fill all fields');
      return;
    }
    try {
      setSubmitting(true);
      if (editId) {
        await updateExpense(editId, { ...form, amount: Number(form.amount) });
        toast.success('Expense updated ✅');
        setEditId(null);
      } else {
        await addExpense({ ...form, amount: Number(form.amount) });
        toast.success('Expense added 💸');
      }
      setForm(emptyForm);
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (exp) => {
    setForm({
      title: exp.title,
      amount: exp.amount,
      category: exp.category,
      date: new Date(exp.date).toISOString().split('T')[0],
    });
    setEditId(exp._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this expense?')) return;
    try {
      await deleteExpense(id);
      toast.success('Expense deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleExport = () => {
    const data = filtered.map((e) => ({
      Title: e.title,
      Amount: formatCurrency(e.amount),
      Category: e.category,
      Date: new Date(e.date).toLocaleDateString(),
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Expenses');
    XLSX.writeFile(wb, 'expenses.xlsx');
    toast.success('Exported to Excel 📊');
  };

  const filtered = expenses.filter((e) => {
    if (filterCat && e.category !== filterCat) return false;
    if (filterDate && new Date(e.date).toISOString().split('T')[0] !== filterDate) return false;
    return true;
  });

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a' }}>💸 Expenses</h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Manage and track all your spending</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleExport}
            title="Export to Excel"
            style={{
              background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52,211,153,0.3)',
              color: '#34d399', borderRadius: '10px', padding: '10px 16px',
              cursor: 'pointer', fontSize: '14px', fontWeight: '600',
              transition: 'all 0.2s',
            }}
            id="export-expenses-btn"
          >⬇️ Export</button>
          <button
            onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }}
            className="btn-primary"
            id="add-expense-btn"
          >{showForm ? '✕ Cancel' : '+ Add Expense'}</button>
        </div>
      </div>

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
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>
                {editId ? '✏️ Edit Expense' : '➕ New Expense'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Title</label>
                    <input className="input-dark" name="title" id="expense-title" placeholder="e.g. Grocery" value={form.title} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', color: '#64748b', display: 'block', marginBottom: '6px', fontWeight: '600' }}>Amount (₹)</label>
                    <input className="input-dark" name="amount" id="expense-amount" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Category</label>
                    <select className="input-dark" name="category" id="expense-category" value={form.category} onChange={handleChange}>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Date</label>
                    <input className="input-dark" name="date" id="expense-date" type="date" value={form.date} onChange={handleChange} />
                  </div>
                </div>
                <button type="submit" className="btn-primary" id="expense-submit-btn" disabled={submitting} style={{ opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? 'Saving...' : editId ? 'Update Expense' : 'Add Expense'}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="glass-card" style={{ padding: '16px', marginBottom: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>🔍 Filter:</span>
        <select className="input-dark" style={{ width: 'auto', minWidth: '140px' }} value={filterCat} onChange={(e) => setFilterCat(e.target.value)} id="filter-category">
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="input-dark" type="date" style={{ width: 'auto' }} value={filterDate} onChange={(e) => setFilterDate(e.target.value)} id="filter-date" />
        {(filterCat || filterDate) && (
          <button onClick={() => { setFilterCat(''); setFilterDate(''); }} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '13px' }}>✕ Clear</button>
        )}
        <span style={{ marginLeft: 'auto', fontSize: '13px', color: '#64748b' }}>{filtered.length} records</span>
      </div>

      {/* Expense list */}
      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#475569' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>💸</div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>No expenses found</div>
            <div style={{ fontSize: '14px', marginTop: '6px' }}>Add your first expense to get started</div>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((exp) => (
                <motion.tr
                  key={exp._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  layout
                >
                  <td style={{ fontWeight: '600', color: '#0f172a' }}>{exp.title}</td>
                  <td><span className={categoryBadge(exp.category)}>{exp.category}</span></td>
                  <td>{new Date(exp.date).toLocaleDateString()}</td>
                  <td style={{ color: '#ef4444', fontWeight: '700' }}>{formatCurrency(exp.amount)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-edit" onClick={() => handleEdit(exp)}>✏️ Edit</button>
                      <button className="btn-danger" onClick={() => handleDelete(exp._id)}>🗑️ Delete</button>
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

export default Expenses;
