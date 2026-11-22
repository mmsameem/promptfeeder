import React, { useState } from 'react';
import { 
  Copy, Check, ExternalLink, Eye, EyeOff, 
  Send, Sparkles, FileCode, CheckCheck, Play 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { copyToClipboard } from '../utils/aiTools';

export function PromptPreview({
  renderedPrompt,
  tokenizedPrompt,
  preferredTool,
  onLaunchTool,
  onDirectRun,
  unfilledCount = 0
}) {
  const [copied, setCopied] = useState(false);
  const [highlightMode, setHighlightMode] = useState(true);

  // Word and character count
  const charCount = renderedPrompt.length;
  const wordCount = renderedPrompt.trim() ? renderedPrompt.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    if (!renderedPrompt) return;
    const success = await copyToClipboard(renderedPrompt);
    if (success) {
      setCopied(true);
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.82 }
      });
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleLaunchPreferred = () => {
    onLaunchTool(preferredTool);
  };

  return (
    <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs overflow-hidden flex flex-col h-full transition-all">
      
      {/* Header Bar */}
      <div className="p-3.5 sm:p-4 border-b border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-[4px] bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center font-bold">
            <FileCode className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-xs sm:text-sm text-[#242424] dark:text-[#F3F2F1] leading-tight">
              Live Assembled Prompt
            </h3>
            <div className="flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#A19F9D] mt-0.5">
              <span>{wordCount} words</span>
              <span>&bull;</span>
              <span>{charCount} characters</span>
            </div>
          </div>
        </div>

        {/* Highlight Mode Toggle */}
        <button
          type="button"
          onClick={() => setHighlightMode(!highlightMode)}
          className={`h-7 px-2.5 text-xs font-semibold rounded-[4px] flex items-center gap-1.5 transition-colors border ${
            highlightMode
              ? 'bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] dark:text-[#2899F5] border-[#0078D4]/30'
              : 'text-[#616161] dark:text-[#A19F9D] bg-white dark:bg-[#292827] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1]'
          }`}
          title="Toggle highlight on replaced fields"
        >
          {highlightMode ? <Eye className="w-3.5 h-3.5 text-[#0078D4]" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Highlight Fields</span>
        </button>
      </div>

      {/* Main Preview Box */}
      <div className="p-4 flex-1 overflow-y-auto max-h-[360px] bg-[#FAFAFA] dark:bg-[#1F1E1D]">
        {!renderedPrompt.trim() ? (
          <div className="h-full flex items-center justify-center text-center text-[#616161] dark:text-[#A19F9D] py-16 text-xs">
            Select a prompt or enter text to see the live compiled prompt here.
          </div>
        ) : highlightMode ? (
          /* Tokenized Highlight Mode */
          <div className="text-xs sm:text-sm font-mono leading-relaxed whitespace-pre-wrap text-[#242424] dark:text-[#F3F2F1]">
            {tokenizedPrompt.map((token, i) => {
              if (token.type === 'filled') {
                return (
                  <span
                    key={i}
                    className="inline-block px-1.5 py-0.5 rounded-[3px] font-semibold bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] dark:text-[#2899F5] border border-[#0078D4]/30 mx-0.5"
                    title={`Filled variable: ${token.original}`}
                  >
                    {token.content}
                  </span>
                );
              } else if (token.type === 'unfilled') {
                return (
                  <span
                    key={i}
                    className="inline-block px-1.5 py-0.5 rounded-[3px] font-bold bg-[#FFF4CE] dark:bg-[#332B14] text-[#797673] dark:text-[#EAA300] border border-[#F9A825]/50 mx-0.5 animate-pulse"
                    title="Unfilled variable - provide value in form"
                  >
                    {token.content}
                  </span>
                );
              } else {
                return <span key={i}>{token.content}</span>;
              }
            })}
          </div>
        ) : (
          /* Pure Plain Text Mode */
          <pre className="text-xs sm:text-sm font-mono leading-relaxed whitespace-pre-wrap text-[#242424] dark:text-[#F3F2F1]">
            {renderedPrompt}
          </pre>
        )}
      </div>

      {/* Unfilled Warning Banner */}
      {unfilledCount > 0 && (
        <div className="px-4 py-2 bg-[#FFF4CE] dark:bg-[#332B14] border-t border-[#F9A825]/40 flex items-center justify-between text-xs text-[#797673] dark:text-[#F3BA47] font-medium">
          <span>⚠️ {unfilledCount} placeholder variable(s) still remain unfilled.</span>
          <span className="text-[11px] opacity-80 hidden sm:inline">You can still copy or launch anytime!</span>
        </div>
      )}

      {/* Main Action Buttons Bar */}
      <div className="p-3.5 sm:p-4 border-t border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#252423] flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        
        {/* Copy Prompt Button */}
        <button
          onClick={handleCopy}
          disabled={!renderedPrompt.trim()}
          className={`h-9 px-3.5 rounded-[4px] font-semibold text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-40 border ${
            copied
              ? 'bg-[#107C10] text-white border-[#107C10]'
              : 'bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] dark:hover:bg-[#323130]'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#616161] dark:text-[#A19F9D]" />
              <span>Copy Prompt</span>
            </>
          )}
        </button>

        {/* Copy & Launch Preferred AI Button */}
        <button
          onClick={handleLaunchPreferred}
          disabled={!renderedPrompt.trim()}
          className="flex-1 h-9 px-4 rounded-[4px] font-semibold text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-40 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white shadow-2xs"
        >
          <Send className="w-4 h-4" />
          <span>Copy & Launch {preferredTool.name}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </button>

        {/* Direct In-App Runner Trigger */}
        <button
          onClick={onDirectRun}
          disabled={!renderedPrompt.trim()}
          className="h-9 px-3 rounded-[4px] font-semibold text-xs flex items-center justify-center gap-1.5 border border-[#0078D4]/40 bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] dark:text-[#2899F5] hover:bg-[#D5EAF9] transition-colors disabled:opacity-40"
          title="Run output directly inside this application"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Run Here</span>
        </button>

      </div>

    </div>
  );
}
