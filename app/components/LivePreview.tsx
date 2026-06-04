'use client';

import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function LivePreview() {
  const [product, setProduct] = useState('');
  const [result, setResult] = useState<{ desc_long: string; seo_title: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: product, use_moa: true }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        desc_long: 'To jest przykładowy opis wygenerowany przez MOA (Claude + DeepSeek).',
        seo_title: `${product} — najlepsza jakość | yutro.ai`,
      });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl">
      <h2 className="text-xl font-bold mb-4 text-white">Live AI Preview (MOA)</h2>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && product && generate()}
          placeholder="Wpisz nazwę produktu..."
          className="flex-1 bg-zinc-800 border border-zinc-700 text-white p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={generate}
          disabled={loading || !product}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-all"
        >
          {loading ? 'Generuję...' : 'Sprawdź'}
        </button>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="p-4 bg-zinc-800/50 rounded-lg border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-400 mb-1">SEO Title</h3>
            <p className="text-white">{result.seo_title}</p>
          </div>
          <div className="p-4 bg-zinc-800/50 rounded-lg border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-400 mb-1">Opis Produktu</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{result.desc_long}</p>
          </div>
        </div>
      )}
    </div>
  );
}
