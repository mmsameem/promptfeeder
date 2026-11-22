import React from 'react';
import { 
  BookOpen, SlidersHorizontal, CheckCircle2, Bot, 
  TrendingUp, Layers, Zap, Clock, ShieldCheck 
} from 'lucide-react';
import { DEFAULT_PROMPTS } from '../data/defaultPrompts';

export function DashboardKpis({
  detectedVariables = [],
  variableValues = {},
  preferredTool,
  history = []
}) {
  const totalPrompts = DEFAULT_PROMPTS.length;
  const totalVars = detectedVariables.length;
  const filledCount = detectedVariables.filter(v => {
    const val = variableValues[v.id];
    return val !== undefined && val !== null && String(val).trim() !== '';
  }).length;

  const percentage = totalVars > 0 ? Math.round((filledCount / totalVars) * 100) : 0;

  // Categories breakdown
  const categoryCounts = DEFAULT_PROMPTS.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {/* 4 Fluent Executive Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        
        {/* Metric 1: Total Model Prompts */}
        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider">
              Prompt Bank Repository
            </span>
            <div className="w-7 h-7 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#242424] dark:text-[#F3F2F1]">
              {totalPrompts}
            </span>
            <span className="text-xs font-semibold text-[#107C10]">
              Verified Models
            </span>
          </div>
          <span className="text-[11px] text-[#616161] dark:text-[#A19F9D] mt-1">
            Sri Lankan Teacher Bank + Build Games
          </span>
        </div>

        {/* Metric 2: Variables Detected */}
        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider">
              Detected Variables
            </span>
            <div className="w-7 h-7 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#242424] dark:text-[#F3F2F1]">
              {totalVars}
            </span>
            <span className="text-xs text-[#616161] dark:text-[#A19F9D]">
              Input Placeholders
            </span>
          </div>
          <span className="text-[11px] text-[#616161] dark:text-[#A19F9D] mt-1">
            Auto-extracted from template brackets
          </span>
        </div>

        {/* Metric 3: Form Readiness */}
        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider">
              Prompt Readiness
            </span>
            <div className="w-7 h-7 rounded bg-[#DFF6DD] dark:bg-[#1C3B2B] text-[#107C10] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#242424] dark:text-[#F3F2F1]">
              {percentage}%
            </span>
            <span className="text-xs font-semibold text-[#107C10]">
              {filledCount}/{totalVars} Completed
            </span>
          </div>
          <div className="w-full bg-[#EDEBE9] dark:bg-[#383838] h-1.5 rounded-full overflow-hidden mt-1.5">
            <div
              className="h-full bg-[#0078D4] transition-all duration-300 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Metric 4: Primary AI Model */}
        <div className="bg-white dark:bg-[#252423] p-4 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider">
              Active Dispatch Engine
            </span>
            <div className="w-7 h-7 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#0078D4] dark:text-[#2899F5] truncate">
              {preferredTool?.name || 'Copilot'}
            </span>
          </div>
          <span className="text-[11px] text-[#616161] dark:text-[#A19F9D] mt-1 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#107C10]" />
            Enterprise ready &bull; Clipboard verified
          </span>
        </div>

      </div>
    </div>
  );
}
