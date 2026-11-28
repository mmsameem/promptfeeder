import React from 'react';
import { 
  Sparkles, RotateCcw, Copy, Send, ExternalLink, 
  Bookmark, Play, Plus, ChevronRight, CheckCheck, Check
} from 'lucide-react';
import { DEFAULT_PROMPTS } from '../data/defaultPrompts';

export function CommandBar({
  activeView,
  promptTitle,
  onFillSampleData,
  onClearValues,
  onSaveTemplate,
  onCopyPrompt,
  onLaunchPreferred,
  onDirectRun,
  preferredTool,
  isCopied,
  canCopy = true
}) {
  const viewLabel = 
    activeView === 'studio' ? 'Prompt Studio' :
    activeView === 'repository' ? `Prompt Bank (${DEFAULT_PROMPTS.length})` :
    activeView === 'dashboard' ? 'KPI Dashboard' :
    activeView === 'saved' ? 'Saved Templates' :
    activeView === 'hub' ? 'AI Relay Hub' : 'Audit History';

  return (
    <div className="bg-white dark:bg-[#201F1E] border-b border-[#E1E1E1] dark:border-[#383838] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 shadow-2xs select-none">
      
      {/* Left: Fluent Breadcrumbs & View Title */}
      <div className="flex items-center gap-1.5 text-xs text-[#616161] dark:text-[#A19F9D] min-w-0">
        <span className="hover:text-[#0078D4] cursor-pointer font-medium hidden sm:inline">MindSoft Tech-Sameem</span>
        <ChevronRight className="w-3 h-3 text-[#A19F9D] hidden sm:inline" />
        <span className="hover:text-[#0078D4] cursor-pointer hidden sm:inline">AI Studio</span>
        <ChevronRight className="w-3 h-3 text-[#A19F9D] hidden sm:inline" />
        <span className="font-semibold text-[#242424] dark:text-[#F3F2F1] capitalize truncate">
          {viewLabel}
        </span>
        {promptTitle && activeView === 'studio' && (
          <>
            <span className="text-[#A19F9D] hidden sm:inline">&bull;</span>
            <span className="text-[#0078D4] dark:text-[#2899F5] font-medium truncate max-w-[110px] sm:max-w-[260px] md:max-w-[340px] hidden xs:inline">
              {promptTitle}
            </span>
          </>
        )}
      </div>

      {/* Right: Fluent Command Buttons (horizontally scrollable without breaking on mobile) */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 py-0.5">
        
        {/* Sample Data Button */}
        <button
          type="button"
          onClick={onFillSampleData}
          className="h-8 px-2 sm:px-2.5 text-xs font-semibold rounded-[4px] bg-[#FAFAFA] dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] border border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] dark:hover:bg-[#323130] active:bg-[#EDEBE9] transition-all flex items-center gap-1.5 shadow-2xs shrink-0"
          title="Autofill sample values for testing"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#0078D4]" />
          <span className="hidden sm:inline">Sample Data</span>
          <span className="sm:hidden text-[11px]">Sample</span>
        </button>

        {/* Reset Button */}
        <button
          type="button"
          onClick={onClearValues}
          className="h-8 px-2 text-xs font-medium rounded-[4px] text-[#616161] dark:text-[#A19F9D] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] hover:text-[#242424] dark:hover:text-[#F3F2F1] transition-colors flex items-center gap-1 shrink-0"
          title="Clear inputs"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <div className="h-4 w-px bg-[#E1E1E1] dark:border-[#383838] mx-0.5 shrink-0" />

        {/* Copy Prompt Button */}
        <button
          type="button"
          onClick={onCopyPrompt}
          disabled={!canCopy}
          className={`h-8 px-2.5 sm:px-3 text-xs font-semibold rounded-[4px] transition-all flex items-center gap-1.5 disabled:opacity-40 border shrink-0 ${
            isCopied
              ? 'bg-[#107C10] text-white border-[#107C10]'
              : 'bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] dark:hover:bg-[#323130]'
          }`}
          title="Copy assembled prompt to clipboard"
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#616161] dark:text-[#A19F9D]" />
              <span className="hidden sm:inline">Copy Prompt</span>
              <span className="sm:hidden text-[11px]">Copy</span>
            </>
          )}
        </button>

        {/* Primary Launch Target AI Button */}
        <button
          type="button"
          onClick={onLaunchPreferred}
          disabled={!canCopy}
          className="h-8 px-2.5 sm:px-3.5 text-xs font-semibold rounded-[4px] bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white transition-all flex items-center gap-1.5 shadow-xs disabled:opacity-40 shrink-0"
          title={`Copy prompt and open ${preferredTool?.name || 'AI Tool'}`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>Launch</span>
          <ExternalLink className="w-3 h-3 opacity-80 hidden xs:inline" />
        </button>

        {/* Run In-App Button */}
        <button
          type="button"
          onClick={onDirectRun}
          disabled={!canCopy}
          className="h-8 px-2 sm:px-2.5 text-xs font-medium rounded-[4px] text-[#0078D4] dark:text-[#2899F5] hover:bg-[#EAF4FC] dark:hover:bg-[#1A344D] transition-colors flex items-center gap-1 disabled:opacity-40 shrink-0"
          title="Execute directly within app"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span className="hidden md:inline">Run Here</span>
        </button>

      </div>

    </div>
  );
}
