import React from 'react';
import { 
  BarChart3, BookOpen, CheckCircle2, Clock, 
  Bot, TrendingUp, Layers, ShieldCheck, ArrowRight,
  ExternalLink, Copy, Check
} from 'lucide-react';
import { DEFAULT_PROMPTS } from '../data/defaultPrompts';
import { AI_TOOLS } from '../utils/aiTools';

export function DashboardView({
  history = [],
  savedTemplates = [],
  preferredTool,
  onOpenStudio,
  onReloadHistory
}) {
  const totalPrompts = DEFAULT_PROMPTS.length;

  // Breakdown by category
  const categoryStats = [
    { name: 'Lesson & Unit Planning', count: 8, color: '#0078D4', pct: 12 },
    { name: 'Content, Explanation & Media', count: 7, color: '#005A9E', pct: 10 },
    { name: 'Assessment, Rubrics & Feedback', count: 8, color: '#107C10', pct: 12 },
    { name: 'Inclusion & Multilingual Support', count: 4, color: '#0891B2', pct: 6 },
    { name: 'Classroom Engagement & Activities', count: 8, color: '#F9A825', pct: 12 },
    { name: 'Teaching Materials Production', count: 7, color: '#D83B01', pct: 10 },
    { name: 'Professional Development & Research', count: 8, color: '#8764B8', pct: 12 },
    { name: 'Interactive Activities & AI Games', count: 16, color: '#004E8C', pct: 23 },
    { name: 'Coding & General Assistant', count: 3, color: '#4F46E5', pct: 4 }
  ];

  return (
    <div className="space-y-5">
      
      {/* Title & Introduction */}
      <div className="bg-white dark:bg-[#252423] p-5 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#0078D4] uppercase tracking-wider">
            <BarChart3 className="w-4 h-4" />
            <span>MindSoft Tech-Sameem Analytics & Performance</span>
          </div>
          <h2 className="text-xl font-bold text-[#242424] dark:text-[#F3F2F1] mt-1">
            Prompt Engineering Executive Dashboard
          </h2>
          <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 max-w-2xl">
            Real-time telemetry and curriculum alignment statistics for digital educator training workshops and AI classroom transformations.
          </p>
        </div>

        <button
          onClick={onOpenStudio}
          className="h-9 px-4 rounded-[4px] bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-semibold flex items-center gap-2 shadow-xs shrink-0"
        >
          <span>Open Prompt Studio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs">
          <span className="text-[11px] font-bold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider block">
            Curated Model Prompts
          </span>
          <div className="text-2xl font-bold text-[#242424] dark:text-[#F3F2F1] mt-1">
            {totalPrompts}
          </div>
          <span className="text-xs text-[#107C10] font-semibold flex items-center gap-1 mt-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Curriculum Aligned
          </span>
        </div>

        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs">
          <span className="text-[11px] font-bold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider block">
            Generated Runs (Audit)
          </span>
          <div className="text-2xl font-bold text-[#242424] dark:text-[#F3F2F1] mt-1">
            {history.length}
          </div>
          <span className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 block">
            Logged in browser storage
          </span>
        </div>

        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs">
          <span className="text-[11px] font-bold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider block">
            Custom Templates
          </span>
          <div className="text-2xl font-bold text-[#242424] dark:text-[#F3F2F1] mt-1">
            {savedTemplates.length}
          </div>
          <span className="text-xs text-[#0078D4] font-semibold mt-1 block">
            User Saved Templates
          </span>
        </div>

        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs">
          <span className="text-[11px] font-bold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider block">
            Target AI Architecture
          </span>
          <div className="text-lg font-bold text-[#0078D4] dark:text-[#2899F5] mt-1 truncate">
            {preferredTool?.name || 'Copilot'}
          </div>
          <span className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 block">
            {preferredTool?.provider} Enterprise
          </span>
        </div>
      </div>

      {/* Two Column Section: Category Distribution Chart & Recent Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Category Breakdown (7 cols on lg) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#252423] p-5 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0078D4]" />
              <span>Prompt Bank Category Distribution</span>
            </h3>
            <span className="text-xs text-[#616161] dark:text-[#A19F9D]">
              71 prompts total
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {categoryStats.map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#242424] dark:text-[#F3F2F1] truncate max-w-xs">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#616161] dark:text-[#A19F9D]">
                      {item.count} prompts
                    </span>
                    <span className="font-semibold text-[#242424] dark:text-[#F3F2F1] w-8 text-right">
                      {item.pct}%
                    </span>
                  </div>
                </div>

                <div className="w-full bg-[#EDEBE9] dark:bg-[#383838] h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Audit Activities (5 cols on lg) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#252423] p-5 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0078D4]" />
                <span>Recent Audit Trail</span>
              </h3>
              <span className="text-xs text-[#616161] dark:text-[#A19F9D]">
                Last {Math.min(history.length, 5)} events
              </span>
            </div>

            {history.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#616161] dark:text-[#A19F9D]">
                No generation events logged yet. Use Prompt Studio to assemble and launch your first prompt!
              </div>
            ) : (
              <div className="space-y-2.5">
                {history.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onReloadHistory(item)}
                    className="p-3 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] hover:border-[#0078D4] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#242424] dark:text-[#F3F2F1] truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] font-semibold shrink-0">
                        {item.toolName}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#616161] dark:text-[#A19F9D] block mt-1">
                      {new Date(item.timestamp).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E1E1E1] dark:border-[#383838] mt-4 flex items-center justify-between text-xs">
            <span className="text-[#616161] dark:text-[#A19F9D]">
              All data persisted locally in browser
            </span>
            <button
              onClick={onOpenStudio}
              className="text-[#0078D4] font-semibold hover:underline flex items-center gap-1"
            >
              <span>Go to Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
