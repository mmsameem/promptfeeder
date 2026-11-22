import React from 'react';
import { 
  ExternalLink, Zap, ArrowRight, ShieldCheck, Star
} from 'lucide-react';
import { AI_TOOLS } from '../utils/aiTools';

export function AiLauncherBar({
  onLaunchTool,
  preferredToolId,
  hasPrompt = false
}) {
  return (
    <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] p-4 shadow-xs transition-all">
      
      {/* Title & Info Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#0078D4] fill-[#0078D4]" />
            <span>Relay to Relevant AI Tool</span>
          </h3>
          <p className="text-[11px] text-[#616161] dark:text-[#A19F9D] mt-0.5">
            Click any AI tool below to auto-copy your compiled prompt and launch its web portal.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#A19F9D] bg-[#FAFAFA] dark:bg-[#201F1E] px-2.5 py-1 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#107C10] shrink-0" />
          <span>Auto-copies prompt to clipboard</span>
        </div>
      </div>

      {/* Grid of AI Tools */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {AI_TOOLS.map((tool) => {
          const isPreferred = tool.id === preferredToolId;

          return (
            <button
              key={tool.id}
              onClick={() => onLaunchTool(tool)}
              className={`p-3 rounded-[4px] border text-left transition-all duration-150 flex flex-col justify-between relative group ${
                isPreferred
                  ? 'border-[#0078D4] bg-[#EAF4FC]/60 dark:bg-[#1A344D]/50 ring-1 ring-[#0078D4]'
                  : 'border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] hover:border-[#0078D4] hover:bg-[#FAFAFA] dark:hover:bg-[#292827]'
              }`}
            >
              {/* Preferred Indicator Pin */}
              {isPreferred && (
                <div className="absolute top-2 right-2 flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0078D4] dark:text-[#2899F5] bg-[#EAF4FC] dark:bg-[#1A344D] px-1 py-0.2 rounded-[2px]">
                  <Star className="w-2.5 h-2.5 fill-[#0078D4]" />
                  <span>Default</span>
                </div>
              )}

              {/* Top row with Icon & Provider */}
              <div className="flex items-start gap-2 mb-2">
                <div className={`w-7 h-7 rounded-[3px] flex items-center justify-center font-bold text-xs shrink-0 ${tool.iconBg}`}>
                  {tool.iconText}
                </div>
                <div className="min-w-0 pr-2">
                  <h4 className="text-xs font-bold text-[#242424] dark:text-[#F3F2F1] group-hover:text-[#0078D4] dark:group-hover:text-[#2899F5] truncate">
                    {tool.name}
                  </h4>
                  <span className="text-[10px] text-[#616161] dark:text-[#A19F9D] block -mt-0.5">
                    {tool.provider}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-[11px] text-[#616161] dark:text-[#A19F9D] line-clamp-2 mb-2 leading-snug">
                {tool.description}
              </p>

              {/* Bottom tag & Launch Arrow */}
              <div className="flex items-center justify-between text-[10px] mt-auto pt-2 border-t border-[#F3F2F1] dark:border-[#383838]">
                <span className="font-semibold text-[#0078D4] dark:text-[#2899F5]">
                  {tool.badge}
                </span>
                <span className="text-[#616161] group-hover:text-[#0078D4] dark:group-hover:text-[#2899F5] font-semibold flex items-center gap-0.5 transition-colors">
                  <span>Launch</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
}
