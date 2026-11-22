import React from 'react';
import { 
  SlidersHorizontal, BookOpen, Bookmark, BarChart3, 
  History, Bot, Settings, ChevronLeft, ChevronRight,
  Sparkles, HelpCircle, Shield, User
} from 'lucide-react';

export function Sidebar({
  activeView,
  setActiveView,
  isCollapsed,
  setIsCollapsed,
  historyCount = 0,
  savedCount = 0,
  onOpenSettings
}) {
  const navItems = [
    {
      id: 'studio',
      label: 'Prompt Studio',
      icon: SlidersHorizontal,
      badge: 'Active'
    },
    {
      id: 'repository',
      label: 'Prompt Bank',
      icon: BookOpen,
      badge: '71'
    },
    {
      id: 'dashboard',
      label: 'KPI Dashboard',
      icon: BarChart3
    },
    {
      id: 'saved',
      label: 'Saved Templates',
      icon: Bookmark,
      badge: savedCount > 0 ? String(savedCount) : null
    },
    {
      id: 'hub',
      label: 'AI Relay Hub',
      icon: Bot,
      badge: '9 Tools'
    },
    {
      id: 'history',
      label: 'Audit History',
      icon: History,
      badge: historyCount > 0 ? String(historyCount) : null
    }
  ];

  return (
    <aside
      className={`fixed lg:static top-14 bottom-0 left-0 z-30 flex flex-col border-r transition-all duration-200 select-none ${
        isCollapsed ? 'w-[68px]' : 'w-[240px]'
      } bg-white dark:bg-[#201F1E] border-[#E1E1E1] dark:border-[#383838]`}
    >
      {/* Top Section / Workspace label */}
      <div className="p-3 border-b border-[#E1E1E1] dark:border-[#383838] flex items-center justify-between">
        {!isCollapsed ? (
          <div className="px-2 py-1">
            <span className="text-[11px] font-semibold text-[#0078D4] dark:text-[#2899F5] uppercase tracking-wider block">
              MindSoft Tech-Sameem
            </span>
            <span className="text-xs font-bold text-[#242424] dark:text-[#F3F2F1] truncate block">
              Prompt Engineering Hub
            </span>
          </div>
        ) : (
          <div className="mx-auto py-1">
            <div className="w-8 h-8 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center font-bold text-xs" title="MindSoft Tech-Sameem">
              MST
            </div>
          </div>
        )}
      </div>

      {/* Primary Navigation Items */}
      <nav className="p-2 space-y-1 flex-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[4px] text-xs font-medium transition-all relative group text-left ${
                isActive
                  ? 'bg-[#EAF4FC] text-[#0078D4] dark:bg-[#1A344D] dark:text-[#2899F5] font-semibold'
                  : 'text-[#242424] dark:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B]'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              {/* Fluent Left Accent Indicator */}
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-[#0078D4] rounded-r" />
              )}

              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#0078D4] dark:text-[#2899F5]' : 'text-[#616161] dark:text-[#A19F9D]'}`} />

              {!isCollapsed && (
                <span className="flex-1 truncate">{item.label}</span>
              )}

              {!isCollapsed && item.badge && (
                <span
                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] shrink-0 ${
                    isActive
                      ? 'bg-[#0078D4] text-white'
                      : 'bg-[#F3F2F1] text-[#616161] dark:bg-[#383838] dark:text-[#A19F9D]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile / Utility Bar */}
      <div className="p-2 border-t border-[#E1E1E1] dark:border-[#383838] space-y-1">
        
        {/* Settings button */}
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-[4px] text-xs text-[#616161] dark:text-[#A19F9D] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] hover:text-[#242424] dark:hover:text-[#F3F2F1] transition-colors"
          title="Settings & API Configuration"
        >
          <Settings className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>Settings</span>}
        </button>

        {/* User Card */}
        <div className={`flex items-center gap-2 px-2 py-2 rounded-[4px] bg-[#FAFAFA] dark:bg-[#292827] border border-[#E1E1E1] dark:border-[#383838] ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-[#0078D4] text-white flex items-center justify-center font-bold text-[11px] shrink-0">
            MS
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold text-[#242424] dark:text-[#F3F2F1] block truncate leading-tight">
                M. M. Sameem
              </span>
              <span className="text-[10px] text-[#616161] dark:text-[#A19F9D] block truncate leading-tight">
                Digital Trainer
              </span>
            </div>
          )}
        </div>

        {/* Rail Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center py-1.5 text-xs text-[#616161] dark:text-[#A19F9D] hover:text-[#242424] dark:hover:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] rounded transition-colors"
          title={isCollapsed ? 'Expand navigation' : 'Collapse navigation'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <div className="flex items-center gap-1.5 text-[11px] font-medium">
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Collapse Sidebar</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
