import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/currency';

const features = [
  { icon: '📊', title: 'Smart Dashboard', desc: 'Visual charts and real-time analytics for your finances' },
  { icon: '💸', title: 'Expense Tracking', desc: 'Track every spend with category filters and export' },
  { icon: '💰', title: 'Income Manager', desc: 'Manage multiple income sources with ease' },
  { icon: '🎯', title: 'Budget Goals', desc: 'Set limits, track progress, stay on target' },
];

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-gradient grid-bg" style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navbar */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 48px',
        borderBottom: '1px solid #e5e7eb',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 50,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px',
          }}>💎</div>
          <span style={{
            fontSize: '20px', fontWeight: '800',
            background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>BudgetBuddy</span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => navigate('/login')}
            style={{
              background: 'transparent', border: '1.5px solid #ddd6fe',
              color: '#7c3aed', borderRadius: '8px', padding: '8px 20px',
              cursor: 'pointer', fontSize: '14px', fontWeight: '600',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => { e.target.style.background = '#f5f3ff'; }}
            onMouseOut={e => { e.target.style.background = 'transparent'; }}
            id="nav-login-btn"
          >Sign In</button>
          <button onClick={() => navigate('/register')} className="btn-primary" id="nav-register-btn">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '90px 24px 70px' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#f5f3ff', border: '1.5px solid #ddd6fe',
            borderRadius: '100px', padding: '6px 16px', marginBottom: '28px',
            fontSize: '13px', color: '#7c3aed', fontWeight: '600',
          }}>
            ✨ Personal Finance, Reimagined — India Edition 🇮🇳
          </div>

          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 70px)',
            fontWeight: '900', lineHeight: '1.1', marginBottom: '20px', color: '#111827',
          }}>
            Take Control of Your{' '}
            <span className="gradient-text">Money 💸</span>
          </h1>

          <p style={{
            fontSize: '18px', color: '#6b7280', maxWidth: '540px',
            margin: '0 auto 40px', lineHeight: '1.8',
          }}>
            Track expenses in ₹, manage income, set budgets and get a beautiful overview of your finances in real time.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/register')}
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
                color: 'white', border: 'none', borderRadius: '12px',
                padding: '14px 32px', fontSize: '16px', fontWeight: '700',
                cursor: 'pointer', boxShadow: '0 6px 24px rgba(124, 58, 237, 0.3)',
              }}
              id="hero-get-started-btn"
            >🚀 Get Started Free</motion.button>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/login')}
              style={{
                background: '#ffffff', color: '#374151',
                border: '1.5px solid #e5e7eb', borderRadius: '12px',
                padding: '14px 32px', fontSize: '16px', fontWeight: '600', cursor: 'pointer',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              }}
              id="hero-login-btn"
            >Sign In →</motion.button>
          </div>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}
          style={{ marginTop: '72px' }}
        >
          <div style={{
            maxWidth: '860px', margin: '0 auto',
            background: '#ffffff', borderRadius: '24px', padding: '28px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.1)',
            border: '1px solid #e5e7eb',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '22px' }}>
              {[
                { label: 'Total Income', val: 824000, color: '#15803d', bg: '#f0fdf4', icon: '💰' },
                { label: 'Expenses', val: 318000, color: '#b91c1c', bg: '#fef2f2', icon: '💸' },
                { label: 'Balance', val: 506000, color: '#1d4ed8', bg: '#eff6ff', icon: '💎' },
                { label: 'Budget Left', val: 182000, color: '#6d28d9', bg: '#f5f3ff', icon: '🎯' },
              ].map(card => (
                <div key={card.label} style={{
                  background: card.bg, borderRadius: '12px', padding: '16px',
                  border: `1px solid ${card.color}22`,
                }}>
                  <div style={{ fontSize: '20px', marginBottom: '8px' }}>{card.icon}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{card.label}</div>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: card.color }}>
                    {formatCurrency(card.val)}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: '#f9fafb', borderRadius: '12px', padding: '18px', border: '1px solid #f3f4f6' }}>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Last 7 Days Spending
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', height: '72px' }}>
                {[40, 65, 35, 80, 55, 70, 45].map((h, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{
                      width: '100%', height: `${h}%`,
                      background: i === 3
                        ? 'linear-gradient(180deg, #7c3aed, #2563eb)'
                        : '#ede9fe',
                      borderRadius: '6px 6px 0 0',
                    }} />
                    <span style={{ fontSize: '10px', color: '#9ca3af' }}>
                      {['M','T','W','T','F','S','S'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section style={{ padding: '60px 48px', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '44px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '10px', color: '#111827' }}>
            Everything you need to{' '}
            <span className="gradient-text">manage money</span>
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '16px' }}>Powerful tools wrapped in a clean, intuitive interface.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }} whileHover={{ y: -4 }}
              className="glass-card" style={{ padding: '28px' }}>
              <div style={{
                fontSize: '28px', marginBottom: '14px',
                width: '52px', height: '52px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                background: '#f5f3ff', borderRadius: '14px',
              }}>{f.icon}</div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px', color: '#111827' }}>{f.title}</h3>
              <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.65' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: 'center', padding: '60px 24px 100px' }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          style={{
            maxWidth: '580px', margin: '0 auto',
            background: 'linear-gradient(135deg, #f5f3ff, #eff6ff)',
            border: '1.5px solid #ddd6fe', borderRadius: '24px', padding: '56px 40px',
            boxShadow: '0 8px 32px rgba(124,58,237,0.1)',
          }}>
          <h2 style={{ fontSize: '30px', fontWeight: '800', marginBottom: '10px', color: '#111827' }}>
            Start your financial journey today
          </h2>
          <p style={{ color: '#6b7280', marginBottom: '28px', fontSize: '15px' }}>
            Track in ₹, grow smarter. It's completely free.
          </p>
          <button onClick={() => navigate('/register')} className="btn-primary"
            style={{ fontSize: '15px', padding: '14px 40px', borderRadius: '12px' }} id="cta-btn">
            Create Free Account →
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
