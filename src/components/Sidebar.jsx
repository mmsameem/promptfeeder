import React from 'react';
import { 
  SlidersHorizontal, BookOpen, Bookmark, BarChart3, 
  History, Bot, Settings, ChevronLeft, ChevronRight,
  Sparkles, HelpCircle, Shield, User, X, Mail, Phone
} from 'lucide-react';
import { DEFAULT_PROMPTS } from '../data/defaultPrompts';
import { AI_TOOLS } from '../utils/aiTools';

export function Sidebar({
  activeView,
  setActiveView,
  isCollapsed,
  setIsCollapsed,
  historyCount = 0,
  savedCount = 0,
  onOpenSettings,
  isMobileOpen = false,
  setIsMobileOpen,
  userName = 'Educator',
  userRole = 'Active Session'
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
      badge: String(DEFAULT_PROMPTS.length)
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
      badge: `${AI_TOOLS.length} Tools`
    },
    {
      id: 'history',
      label: 'Audit History',
      icon: History,
      badge: historyCount > 0 ? String(historyCount) : null
    }
  ];

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden transition-opacity animate-in fade-in duration-200"
          aria-hidden="true"
        />
      )}

      {/* Sidebar: Mobile Drawer (fixed z-50) & Desktop Persistent Bar (lg:static) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 lg:z-30 flex flex-col border-r bg-white dark:bg-[#201F1E] border-[#E1E1E1] dark:border-[#383838] shadow-2xl lg:shadow-none transition-all duration-200 select-none ${
          /* Mobile visibility: translate off-screen when closed */
          isMobileOpen ? 'translate-x-0 w-72 max-w-[85vw]' : '-translate-x-full lg:translate-x-0'
        } ${
          /* Desktop width: respects isCollapsed */
          isCollapsed ? 'lg:w-[68px]' : 'lg:w-[240px]'
        } lg:static`}
      >
        {/* Top Section / Header */}
        <div className="p-3 border-b border-[#E1E1E1] dark:border-[#383838] flex items-center justify-between">
          {(!isCollapsed || isMobileOpen) ? (
            <div className="px-2 py-1 min-w-0">
              <span className="text-[11px] font-semibold text-[#0078D4] dark:text-[#2899F5] uppercase tracking-wider block truncate">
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

          {/* Mobile Close Button (X) */}
          <button
            onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded text-[#616161] hover:text-[#242424] dark:text-[#A19F9D] dark:hover:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] transition-colors"
            title="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Primary Navigation Items */}
        <nav className="p-2 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            const showExpanded = !isCollapsed || isMobileOpen;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[4px] text-xs font-medium transition-all relative group text-left ${
                  isActive
                    ? 'bg-[#EAF4FC] text-[#0078D4] dark:bg-[#1A344D] dark:text-[#2899F5] font-semibold'
                    : 'text-[#242424] dark:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B]'
                }`}
                title={!showExpanded ? item.label : undefined}
              >
                {/* Fluent Left Accent Indicator */}
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-[#0078D4] rounded-r" />
                )}

                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#0078D4] dark:text-[#2899F5]' : 'text-[#616161] dark:text-[#A19F9D]'}`} />

                {showExpanded && (
                  <span className="flex-1 truncate">{item.label}</span>
                )}

                {showExpanded && item.badge && (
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
            onClick={() => {
              onOpenSettings();
              if (setIsMobileOpen) setIsMobileOpen(false);
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-[4px] text-xs text-[#616161] dark:text-[#A19F9D] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] hover:text-[#242424] dark:hover:text-[#F3F2F1] transition-colors"
            title="Settings & API Configuration"
          >
            <Settings className="w-4 h-4 shrink-0" />
            {(!isCollapsed || isMobileOpen) && <span>Settings</span>}
          </button>

          {/* User Workspace Card */}
          <div 
            onClick={() => {
              onOpenSettings();
              if (setIsMobileOpen) setIsMobileOpen(false);
            }}
            className={`flex items-center gap-2 px-2 py-2 rounded-[4px] bg-[#FAFAFA] dark:bg-[#292827] border border-[#E1E1E1] dark:border-[#383838] cursor-pointer hover:border-[#0078D4] transition-colors ${isCollapsed && !isMobileOpen ? 'justify-center' : ''}`}
            title="Active Workspace - Click to customize settings"
          >
            <div className="w-7 h-7 rounded-full bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] dark:text-[#2899F5] flex items-center justify-center font-bold text-[11px] shrink-0 border border-[#0078D4]/20">
              <User className="w-3.5 h-3.5" />
            </div>
            {(!isCollapsed || isMobileOpen) && (
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#242424] dark:text-[#F3F2F1] block truncate leading-tight">
                  {userName || 'Educator'}
                </span>
                <span className="text-[10px] text-[#107C10] font-medium flex items-center gap-1 leading-tight">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#107C10] inline-block" />
                  {userRole || 'Active Session'}
                </span>
              </div>
            )}
          </div>

          {/* Platform Curator & Contact Badge */}
          {(!isCollapsed || isMobileOpen) && (
            <div className="px-2 pt-1 pb-0.5 text-[10px] text-[#616161] dark:text-[#A19F9D] leading-tight space-y-1.5 border-t border-[#E1E1E1]/60 dark:border-[#383838]/60 mt-1">
              <div>
                <span>Curated by </span>
                <strong className="text-[#242424] dark:text-[#F3F2F1] font-semibold">M. M. Sameem</strong>
                <span className="text-[9px] block text-[#0078D4] dark:text-[#2899F5] font-medium">Digital Transformation Trainer</span>
              </div>
              <div className="flex flex-col gap-1 text-[10px] pt-0.5">
                <a
                  href="mailto:sameemict@gmail.com"
                  className="flex items-center gap-1.5 text-[#616161] dark:text-[#A19F9D] hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors truncate"
                  title="Email: sameemict@gmail.com"
                >
                  <Mail className="w-3 h-3 text-[#0078D4] shrink-0" />
                  <span className="truncate font-medium">sameemict@gmail.com</span>
                </a>
                <a
                  href="tel:+94787515159"
                  className="flex items-center gap-1.5 text-[#616161] dark:text-[#A19F9D] hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors"
                  title="Phone / WhatsApp: +94787515159"
                >
                  <Phone className="w-3 h-3 text-[#107C10] shrink-0" />
                  <span className="font-medium">+94 78 751 5159</span>
                </a>
              </div>
            </div>
          )}

          {/* Desktop Rail Collapse Toggle (hidden on mobile) */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex w-full items-center justify-center py-1.5 text-xs text-[#616161] dark:text-[#A19F9D] hover:text-[#242424] dark:hover:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] rounded transition-colors"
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
    </>
  );
}
