'use client';

import { useState, useEffect } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface Product {
  id: string;
  name: string;
  category?: string;
  image_url?: string;
}

interface GenerateResult {
  desc_long: string;
  seo_title: string;
  shorts_script: {
    hook: string;
    body: string[];
    cta: string;
  };
}

export default function StudioPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/shopify/products`);
      const data = await res.json();
      setProducts(data);
    } catch {
      // Demo fallback
      setProducts([
        { id: '1', name: 'Przykładowy produkt A', category: 'Demo' },
        { id: '2', name: 'Przykładowy produkt B', category: 'Demo' },
      ]);
    }
    setLoading(false);
  };

  const generateAI = async (id: string) => {
    setGenerating(true);
    setResult(null);
    try {
      const res = await fetch(`${API}/api/shopify/generate/${id}`, { method: 'POST' });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        desc_long: 'Przykładowy opis wygenerowany przez MOA (Claude + DeepSeek).',
        seo_title: `${selectedProduct?.name} — yutro.ai`,
        shorts_script: {
          hook: 'Nie uwierzysz co ten produkt potrafi!',
          body: ['Funkcja 1: oszczędza czas', 'Funkcja 2: lepsza jakość', 'Funkcja 3: niższa cena'],
          cta: 'Kup teraz i sprawdź sam!',
        },
      });
    }
    setGenerating(false);
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <header className="mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Shorts Factory Studio
          </h1>
          <p className="text-zinc-500 mt-2">Zarządzaj produktami i twórz wiralowe treści AI.</p>
        </div>
        <div className="flex gap-3">
          <a href="/" className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors text-sm">
            ← Strona główna
          </a>
          <button onClick={fetchProducts} className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors text-sm">
            Odśwież sklep
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
            Produkty Shopify
          </h2>
          {loading ? (
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="h-24 bg-zinc-900 rounded-xl" />)}
            </div>
          ) : products.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedProduct(p)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedProduct?.id === p.id
                  ? 'bg-zinc-800 border-blue-500'
                  : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <div className="flex gap-4">
                {p.image_url && <img src={p.image_url} alt="" className="w-16 h-16 object-cover rounded-lg" />}
                <div>
                  <h3 className="font-medium text-sm line-clamp-2">{p.name}</h3>
                  <p className="text-zinc-500 text-xs mt-1">{p.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-8">
          {selectedProduct ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 sticky top-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                  <p className="text-zinc-400 text-sm">ID: {selectedProduct.id}</p>
                </div>
                <button
                  onClick={() => generateAI(selectedProduct.id)}
                  disabled={generating}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all"
                >
                  {generating ? 'Generuję MOA + Shorts...' : '🚀 Generuj Content AI'}
                </button>
              </div>

              {result && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="p-6 bg-black/40 rounded-xl border border-zinc-800">
                      <h3 className="text-blue-400 font-bold mb-2 uppercase text-xs tracking-widest">Opis MOA</h3>
                      <p className="text-zinc-300 text-sm leading-relaxed">{result.desc_long}</p>
                    </div>
                    <div className="p-6 bg-black/40 rounded-xl border border-zinc-800">
                      <h3 className="text-purple-400 font-bold mb-2 uppercase text-xs tracking-widest">SEO Title</h3>
                      <p className="text-white text-lg font-medium">{result.seo_title}</p>
                    </div>
                  </div>
                  <div>
                    <div className="p-6 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl border border-zinc-700">
                      <h3 className="text-pink-500 font-bold mb-4 uppercase text-xs tracking-widest">🎬 Scenariusz Shorts (60s)</h3>
                      <div className="space-y-4">
                        <div className="border-l-2 border-pink-500 pl-4">
                          <span className="text-[10px] text-zinc-500 font-mono">HOOK</span>
                          <p className="text-white font-semibold text-sm">{result.shorts_script.hook}</p>
                        </div>
                        <div className="border-l-2 border-zinc-700 pl-4">
                          <span className="text-[10px] text-zinc-500 font-mono">BODY</span>
                          <ul className="text-zinc-300 text-sm list-disc list-inside space-y-1">
                            {result.shorts_script.body.map((b, i) => <li key={i}>{b}</li>)}
                          </ul>
                        </div>
                        <div className="border-l-2 border-emerald-500 pl-4">
                          <span className="text-[10px] text-zinc-500 font-mono">CTA</span>
                          <p className="text-emerald-400 font-semibold text-sm">{result.shorts_script.cta}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {!result && !generating && (
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-zinc-800 rounded-2xl text-zinc-600 text-sm">
                  Kliknij przycisk, aby rozpocząć generowanie AI.
                </div>
              )}
            </div>
          ) : (
            <div className="h-96 flex items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-900 rounded-3xl">
              Wybierz produkt z listy po lewej.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
