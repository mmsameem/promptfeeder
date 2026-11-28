import React from 'react';
import { 
  Bot, ExternalLink, Check, Star, ShieldCheck, 
  ArrowRight, Zap, CheckCircle2, Globe 
} from 'lucide-react';
import { AI_TOOLS } from '../utils/aiTools';

export function AiHubView({
  preferredToolId,
  setPreferredToolId,
  onLaunchTool,
  renderedPrompt
}) {
  return (
    <div className="space-y-4">
      
      {/* Title Card */}
      <div className="bg-white dark:bg-[#252423] p-5 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#0078D4] uppercase tracking-wider">
            <Bot className="w-4 h-4" />
            <span>AI Relay Architecture & Integrations</span>
          </div>
          <h2 className="text-xl font-bold text-[#242424] dark:text-[#F3F2F1] mt-1">
            Enterprise Model Dispatch Hub
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 max-w-2xl">
            Select your preferred enterprise target model. When you click Launch, PromptFeeder automatically packages your rendered curriculum prompt into your clipboard and opens the model's secure web portal.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] text-xs font-semibold border border-[#0078D4]/20 shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>{AI_TOOLS.length} Verified AI Providers</span>
        </div>
      </div>

      {/* Grid of AI Models */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {AI_TOOLS.map((tool) => {
          const isDefault = tool.id === preferredToolId;

          return (
            <div
              key={tool.id}
              className={`bg-white dark:bg-[#252423] p-5 rounded-[6px] border shadow-xs flex flex-col justify-between transition-all ${
                isDefault
                  ? 'border-[#0078D4] ring-1 ring-[#0078D4]'
                  : 'border-[#E1E1E1] dark:border-[#383838] hover:border-[#8A8886]'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-[4px] flex items-center justify-center font-bold text-xs ${tool.iconBg}`}>
                      {tool.iconText}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-1.5">
                        <span>{tool.name}</span>
                        {isDefault && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-[#0078D4] text-white">
                            Default
                          </span>
                        )}
                      </h3>
                      <span className="text-[11px] text-[#616161] dark:text-[#A19F9D]">
                        {tool.provider}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-[3px] bg-[#F3F2F1] dark:bg-[#201F1E] text-[#616161] dark:text-[#A19F9D] border border-[#E1E1E1] dark:border-[#383838]">
                    {tool.badge}
                  </span>
                </div>

                <p className="text-xs text-[#616161] dark:text-[#A19F9D] leading-relaxed mb-4">
                  {tool.description}
                </p>

                {/* Capabilities list */}
                <div className="space-y-1.5 text-xs text-[#242424] dark:text-[#F3F2F1] border-t border-[#F3F2F1] dark:border-[#383838] pt-3 mb-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#616161] dark:text-[#A19F9D]">Direct Query URL:</span>
                    <span className="font-semibold">{tool.supportsDirectQuery ? 'Supported' : 'Clipboard Relay'}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#616161] dark:text-[#A19F9D]">Target Interface:</span>
                    <span className="font-mono text-[#0078D4] dark:text-[#2899F5]">{tool.webUrl.replace('https://', '')}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-3 border-t border-[#F3F2F1] dark:border-[#383838]">
                <button
                  type="button"
                  onClick={() => {
                    setPreferredToolId(tool.id);
                    localStorage.setItem('prompt_feeder_preferred_tool', tool.id);
                  }}
                  disabled={isDefault}
                  className={`flex-1 h-8 px-2 text-xs font-semibold rounded-[4px] border transition-colors ${
                    isDefault
                      ? 'bg-[#EAF4FC] text-[#0078D4] border-[#0078D4]/40 cursor-default'
                      : 'bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1]'
                  }`}
                >
                  {isDefault ? 'Selected Default' : 'Set as Default'}
                </button>

                <button
                  type="button"
                  onClick={() => onLaunchTool(tool)}
                  className="h-8 px-3 rounded-[4px] bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                  title="Copy prompt and launch this AI portal"
                >
                  <span>Launch</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
