import LivePreview from './components/LivePreview';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
          yutro.ai
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12">
          Automatyzacja e-commerce nowej generacji. <br />
          Opisy produktów, chatboty i wideo w zasięgu jednego kliknięcia.
        </p>
        
        {/* Live Preview Component Integration */}
        <div className="mb-12">
          <LivePreview />
        </div>

        <div className="flex justify-center gap-4">
          <a 
            href="/studio" 
            className="bg-zinc-100 text-black px-8 py-4 rounded-full font-bold hover:bg-white transition-all transform hover:scale-105"
          >
            Otwórz Studio Wideo (Shopify Connect)
          </a>
        </div>
      </section>

      {/* Feature Bento Grid (Simplified) */}
      <section className="max-w-6xl mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all">
          <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-6 text-blue-500 text-2xl font-mono">AI</div>
          <h3 className="text-xl font-bold mb-2 text-white">OpisAI (MOA)</h3>
          <p className="text-zinc-400 text-sm">
            Mieszanka agentów (Claude + DeepSeek) dla najwyższej jakości copywritingu.
          </p>
        </div>
        <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all">
          <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-6 text-purple-500 text-2xl font-mono">GP</div>
          <h3 className="text-xl font-bold mb-2 text-white">SklepGPT</h3>
          <p className="text-zinc-400 text-sm">
            Chatbot z pełnym dostępem do stanów magazynowych i trackingiem zamówień.
          </p>
        </div>
        <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all">
          <div className="w-12 h-12 bg-emerald-600/20 rounded-lg flex items-center justify-center mb-6 text-emerald-500 text-2xl font-mono">SF</div>
          <h3 className="text-xl font-bold mb-2 text-white">ShortsFactory</h3>
          <p className="text-zinc-400 text-sm">
            Zamień kartę produktu w wiralowy YouTube Short w 60 sekund.
          </p>
        </div>
      </section>

      {/* Footer / Newsletter */}
      <footer className="border-t border-zinc-900 py-12 text-center">
        <p className="text-zinc-500 text-sm">
          &copy; 2026 BONZO Shell Shop. Projekt: yutro.ai
        </p>
      </footer>
    </main>
  );
}
