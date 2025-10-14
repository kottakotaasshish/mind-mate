import { useState } from 'react'

async function fetchJSON(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
  return r.json();
}

export default function App() {
  const [nodeMsg, setNodeMsg] = useState<string>('');
  const [djangoMsg, setDjangoMsg] = useState<string>('');

  const checkNode = async () => {
    try {
      const data = await fetchJSON('http://localhost:3000/health');
      setNodeMsg(JSON.stringify(data));
    } catch (e: any) {
      setNodeMsg('Error: ' + (e?.message ?? 'unknown'));
    }
  };

  const checkDjango = async () => {
    try {
      const data = await fetchJSON('http://localhost:8000/health');
      setDjangoMsg(JSON.stringify(data));
    } catch (e: any) {
      setDjangoMsg('Error: ' + (e?.message ?? 'unknown'));
    }
  };

  const Card = ({ title, onClick, msg }: { title: string; onClick: () => void; msg: string }) => (
    <div style={{ padding: 16, background: '#171717', borderRadius: 12, width: 360 }}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      <button onClick={onClick} style={{ padding: '8px 12px', borderRadius: 8 }}>
        Ping /health
      </button>
      <pre style={{ marginTop: 12, background: '#111', color: '#0f0', padding: 12, borderRadius: 8 }}>
        {msg || 'Click the button'}
      </pre>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      gap: 24,
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(180deg,#0b0b12 0%, #0f0f17 100%)',
      color: '#eaeaea',
      padding: 24
    }}>
      <div style={{ textAlign: 'center', position: 'absolute', top: 20, width: '100%' }}>
        <h1 style={{ margin: 0 }}>Project Progress: Health Checks</h1>
        <p style={{ opacity: .8, marginTop: 4 }}>
          Frontend (Vite) calling two backends: Node (Express) & Django
        </p>
      </div>
      <Card title="Node Service (http://localhost:3000)" onClick={checkNode} msg={nodeMsg} />
      <Card title="Django Service (http://localhost:8000)" onClick={checkDjango} msg={djangoMsg} />
    </div>
  );
}
