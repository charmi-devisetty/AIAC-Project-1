import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-page)' }}>
      <Sidebar />
      <main style={{
        flex: 1,
        marginLeft: '240px',
        padding: '32px',
        minHeight: '100vh',
        background: 'radial-gradient(ellipse 60% 40% at 80% 0%, rgba(124, 58, 237, 0.05) 0%, transparent 60%)',
      }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;

