import React, { useState } from 'react';
import { X, History, Trash2, ArrowUpRight, Copy, Check, Search } from 'lucide-react';
import { copyToClipboard } from '../utils/aiTools';

export function HistoryModal({
  isOpen,
  onClose,
  history,
  onReloadHistoryItem,
  onClearHistory
}) {
  const [copiedId, setCopiedId] = useState(null);
  const [filterQuery, setFilterQuery] = useState('');

  if (!isOpen) return null;

  const handleCopy = async (item, e) => {
    e.stopPropagation();
    const ok = await copyToClipboard(item.prompt);
    if (ok) {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const filteredHistory = history.filter(h => 
    !filterQuery.trim() ||
    h.title?.toLowerCase().includes(filterQuery.toLowerCase()) ||
    h.prompt?.toLowerCase().includes(filterQuery.toLowerCase()) ||
    h.toolName?.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        
        {/* Fluent Modal Header */}
        <div className="h-12 px-5 border-b border-[#E1E1E1] dark:border-[#383838] flex items-center justify-between bg-[#FAFAFA] dark:bg-[#201F1E]">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#0078D4]" />
            <h3 className="font-bold text-sm text-[#242424] dark:text-[#F3F2F1]">
              Audit Log & Prompt Generation History
            </h3>
            <span className="text-[11px] font-semibold px-2 py-0.2 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4]">
              {history.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-xs text-[#D13438] hover:underline flex items-center gap-1 px-2 py-1 rounded"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1 rounded text-[#616161] hover:text-[#242424] dark:hover:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="px-5 py-2.5 border-b border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#252423]">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#616161] dark:text-[#A19F9D]" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter history records by keyword or AI tool..."
              className="w-full h-8 pl-8 pr-3 text-xs rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] focus:outline-none focus:border-[#0078D4]"
            />
          </div>
        </div>

        {/* List of Records */}
        <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-2.5">
          {filteredHistory.length === 0 ? (
            <div className="py-14 text-center text-[#616161] dark:text-[#A19F9D] text-xs">
              <History className="w-8 h-8 mx-auto mb-2 opacity-40 text-[#0078D4]" />
              <p className="font-semibold text-[#242424] dark:text-[#F3F2F1]">No history records found.</p>
              <p className="text-[11px] mt-1">
                Prompts dispatched to external AI tools are automatically logged here.
              </p>
            </div>
          ) : (
            filteredHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onReloadHistoryItem(item);
                  onClose();
                }}
                className="p-3.5 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] hover:border-[#0078D4] hover:bg-white dark:hover:bg-[#292827] cursor-pointer transition-all group"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#242424] dark:text-[#F3F2F1] group-hover:text-[#0078D4] dark:group-hover:text-[#2899F5] flex items-center gap-1.5">
                      <span>{item.title || 'Untitled Prompt'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    <span className="text-[10px] text-[#616161] dark:text-[#A19F9D]">
                      {new Date(item.timestamp).toLocaleString()} &bull; Dispatched to: <strong className="text-[#0078D4] dark:text-[#2899F5]">{item.toolName || 'AI'}</strong>
                    </span>
                  </div>

                  <button
                    onClick={(e) => handleCopy(item, e)}
                    className="p-1.5 rounded text-[#616161] hover:text-[#0078D4] hover:bg-[#EAF4FC] dark:hover:bg-[#1A344D] transition-colors"
                    title="Copy this prompt"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-[#107C10]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#616161] dark:text-[#A19F9D] line-clamp-2 font-mono bg-white dark:bg-[#252423] p-2 rounded-[3px] border border-[#E1E1E1] dark:border-[#383838] mt-2 leading-relaxed">
                  {item.prompt}
                </p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
