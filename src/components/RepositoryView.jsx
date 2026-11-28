import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Search, Filter, ArrowRight, Tag, 
  Sparkles, Check, ChevronRight, Layers, FileText, Mail, Phone 
} from 'lucide-react';
import { DEFAULT_PROMPTS } from '../data/defaultPrompts';

export function RepositoryView({
  onSelectPrompt,
  searchQuery,
  setSearchQuery
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories list
  const categories = useMemo(() => {
    const set = new Set(DEFAULT_PROMPTS.map(p => p.category));
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered prompts
  const filtered = useMemo(() => {
    return DEFAULT_PROMPTS.filter(p => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchQuery = !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.corePrompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.useWhen && p.useWhen.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-4">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-[#252423] p-5 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#0078D4]" />
            <span>AI Prompt Bank Repository ({DEFAULT_PROMPTS.length} Model Prompts)</span>
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 max-w-2xl leading-relaxed">
            Curated hands-on training prompts for Sri Lankan educators and professional practitioners by <strong>M. M. Sameem</strong>. Includes 50 core curriculum prompts and 15 interactive HTML/Smart Board game builders.
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2 text-[11px] text-[#616161] dark:text-[#A19F9D]">
            <span className="font-semibold text-[#0078D4] dark:text-[#2899F5]">Trainer Inquiries:</span>
            <a href="mailto:sameemict@gmail.com" className="flex items-center gap-1 hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors font-medium">
              <Mail className="w-3 h-3 text-[#0078D4]" />
              <span>sameemict@gmail.com</span>
            </a>
            <span className="text-[#A19F9D]">&bull;</span>
            <a href="tel:+94787515159" className="flex items-center gap-1 hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors font-medium">
              <Phone className="w-3 h-3 text-[#107C10]" />
              <span>+94 78 751 5159</span>
            </a>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#616161] dark:text-[#A19F9D]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompt bank..."
            className="w-full h-9 pl-9 pr-3 text-xs rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] dark:placeholder:text-[#A19F9D] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4]"
          />
        </div>
      </div>

      {/* Category Filter Pills (Fluent Style) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-[4px] whitespace-nowrap transition-colors border ${
              selectedCategory === cat
                ? 'bg-[#0078D4] text-white border-[#0078D4]'
                : 'bg-white dark:bg-[#252423] text-[#242424] dark:text-[#F3F2F1] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B]'
            }`}
          >
            {cat} {cat === 'All' ? `(${DEFAULT_PROMPTS.length})` : ''}
          </button>
        ))}
      </div>

      {/* Grid of Prompt Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectPrompt(item)}
            className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs hover:border-[#0078D4] hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0078D4] dark:text-[#2899F5] px-1.5 py-0.5 rounded bg-[#EAF4FC] dark:bg-[#1A344D]">
                  {item.category}
                </span>
                <span className="text-[11px] font-medium text-[#616161] dark:text-[#A19F9D]">
                  {item.variables.length} vars
                </span>
              </div>

              <h3 className="text-sm font-bold text-[#242424] dark:text-[#F3F2F1] group-hover:text-[#0078D4] dark:group-hover:text-[#2899F5] leading-snug">
                {item.title}
              </h3>

              {item.useWhen && (
                <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1.5 line-clamp-2 leading-relaxed">
                  <span className="font-semibold text-[#242424] dark:text-[#F3F2F1]">Use when:</span> {item.useWhen}
                </p>
              )}

              {/* Variable Pills */}
              <div className="flex flex-wrap gap-1 mt-3">
                {item.variables.slice(0, 4).map((v, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#F3F2F1] dark:bg-[#201F1E] text-[#616161] dark:text-[#A19F9D] border border-[#E1E1E1] dark:border-[#383838]"
                  >
                    [{v}]
                  </span>
                ))}
                {item.variables.length > 4 && (
                  <span className="text-[10px] text-[#A19F9D] self-center">
                    +{item.variables.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Action Strip */}
            <div className="pt-3 mt-3 border-t border-[#F3F2F1] dark:border-[#383838] flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#616161] dark:text-[#A19F9D] font-mono">
                ID: #{item.id}
              </span>
              <span className="text-[#0078D4] dark:text-[#2899F5] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Load in Studio</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
