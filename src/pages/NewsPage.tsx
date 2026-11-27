import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { NEWS_ARTICLES } from '../lib/data/vehicles';
import { NewsArticle } from '../types/automotive';

const NEWS_CATEGORIES = ['All', 'Motorsport', 'Innovation', 'Design'];

export function NewsPage() {
  const [category, setCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const items =
    category === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === category);

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="border-b border-white/10 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
            Editorial Journal
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none">
            News &amp; Dispatches
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter journal dispatches"
          className="flex items-center gap-1.5 flex-wrap bg-[#111216] p-1.5 border border-white/10"
        >
          {NEWS_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#E5A93C] text-[#070708] font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((article) => (
          <article
            key={article.id}
            className="border border-white/10 bg-[#0d0e11] flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="aspect-[16/9] overflow-hidden bg-[#111216]">
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                  <span className="text-[#E5A93C]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl md:text-3xl uppercase text-white leading-tight">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{article.excerpt}</p>
              </div>
            </div>

            <div className="px-7 pb-7">
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E5A93C] hover:text-white transition-colors cursor-pointer"
              >
                <span>Read Dispatch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Panel */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
        >
          <div className="bg-[#0e0f13] border border-white/15 max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#E5A93C]">
                  <span>{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.date}</span>
                </div>
                <h2 className="mt-2 font-display text-3xl md:text-4xl uppercase text-white">
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close dispatch"
                className="p-2 border border-white/15 text-zinc-300 hover:text-white hover:border-[#E5A93C] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[16/9] overflow-hidden border border-white/10">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-sm md:text-base text-zinc-300 leading-relaxed">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
