export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      background: '#000',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center',
    }}>
      <p style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#555', textTransform: 'uppercase', marginBottom: '2rem' }}>
        yutro.company
      </p>

      <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 700, lineHeight: 1.05, margin: '0 0 1.5rem', color: '#fff' }}>
        AI dla e-commerce.
      </h1>

      <p style={{ fontSize: '1rem', color: '#555', maxWidth: '400px', lineHeight: 1.7, margin: '0 0 3rem' }}>
        Opisy produktów, chatboty i wideo — generowane automatycznie.
        Wkrótce w early access.
      </p>

      <a
        href="mailto:kontakt@yutro.company"
        style={{ fontSize: '13px', color: '#888', textDecoration: 'none', borderBottom: '1px solid #333', paddingBottom: '2px' }}
      >
        kontakt@yutro.company
      </a>

      <footer style={{ position: 'absolute', bottom: '2rem', fontSize: '11px', color: '#333' }}>
        2026 yutro.company
      </footer>
    </main>
  );
}
