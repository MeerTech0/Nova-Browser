import { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

/**
 * Nova AI Search bar for the new tab page.
 * Sends the query to the configured AI search endpoint
 * (pref: nova.search.ai.endpoint, default: Perplexity).
 */
export function AISearchBar() {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    // AI search endpoint — override via nova.search.ai.endpoint pref.
    const endpoint = "https://www.perplexity.ai/search?q=";
    globalThis.location.href = endpoint + encodeURIComponent(q);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="group relative flex items-center rounded-2xl border border-violet-400/30 bg-gradient-to-r from-violet-500/10 via-slate-800/60 to-cyan-500/10 backdrop-blur-md shadow-[0_0_40px_rgba(124,92,255,0.15)] transition-all focus-within:border-violet-400/60 focus-within:shadow-[0_0_60px_rgba(124,92,255,0.30)]">
        <div className="pl-4 pr-2 text-violet-300">
          <Sparkles size={20} />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask Nova AI anything…"
          className="w-full bg-transparent border-none outline-none px-2 py-3.5 text-gray-100 placeholder:text-gray-400"
          autoFocus
        />
        <button
          type="submit"
          aria-label="Search with Nova AI"
          className="m-1.5 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95"
        >
          Ask AI
          <ArrowRight size={16} />
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-gray-500">
        Nova AI Search · private by design · no tracking
      </p>
    </form>
  );
}
