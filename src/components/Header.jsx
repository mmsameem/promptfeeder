import React from 'react';
import { 
  LayoutGrid, Menu, X, Search, Bell, Settings, HelpCircle, 
  Moon, Sun, ChevronDown, Bot, Sparkles, Check, User
} from 'lucide-react';
import { AI_TOOLS } from '../utils/aiTools';

export function Header({
  darkMode,
  setDarkMode,
  preferredToolId,
  setPreferredToolId,
  onOpenHistory,
  onOpenSettings,
  searchQuery,
  setSearchQuery,
  historyCount = 0,
  onToggleMobileMenu,
  isMobileMenuOpen = false,
  userName = 'Educator',
  userRole = 'Active Session'
}) {
  const currentTool = AI_TOOLS.find(t => t.id === preferredToolId) || AI_TOOLS[0];

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#0078D4] text-white flex items-center justify-between px-2.5 sm:px-4 shadow-sm select-none">
      
      {/* Left: Hamburger / App Launcher & Brand */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        
        {/* Mobile Hamburger / Desktop App Launcher */}
        <button
          onClick={onToggleMobileMenu}
          className="p-1.5 rounded hover:bg-white/10 active:bg-white/20 transition-colors flex items-center justify-center"
          title={isMobileMenuOpen ? "Close Menu" : "Open Navigation Menu"}
          aria-label="Navigation Menu"
        >
          <span className="lg:hidden">
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </span>
          <span className="hidden lg:inline-block">
            <LayoutGrid className="w-5 h-5 text-white" />
          </span>
        </button>

        {/* Brand & Suite Title */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-white text-[#0078D4] flex items-center justify-center font-black text-xs shadow-xs shrink-0">
            PF
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm sm:text-base tracking-tight text-white">
                PromptFeeder
              </span>
              <span className="hidden md:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-white/15 text-white border border-white/20">
                MindSoft Tech-Sameem
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Center: Global Search Bar (Desktop only) */}
      <div className="flex-1 max-w-xl mx-4 hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/70 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompt repository, syllabus topics, curriculum variables (Ctrl+K)..."
            className="w-full h-8 pl-9 pr-14 text-xs rounded bg-white/15 hover:bg-white/20 focus:bg-white text-white focus:text-[#242424] placeholder:text-white/70 focus:placeholder:text-[#616161] border border-transparent focus:border-[#005A9E] focus:outline-none transition-all shadow-inner"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-black/20 text-white/80 pointer-events-none">
            Ctrl+K
          </kbd>
        </div>
      </div>

      {/* Right: Actions, Target Model, Profile */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        
        {/* Active Target AI Tool Selector */}
        <div className="relative flex items-center bg-white/15 hover:bg-white/20 rounded px-2 py-1 text-xs transition-colors border border-white/15 max-w-[125px] sm:max-w-none">
          <Bot className="w-3.5 h-3.5 mr-1 text-white/90 shrink-0" />
          <span className="text-white/80 text-[11px] font-normal mr-1 hidden lg:inline">
            Target AI:
          </span>
          <select
            value={preferredToolId}
            onChange={(e) => setPreferredToolId(e.target.value)}
            aria-label="Target AI Tool"
            className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer text-[11px] sm:text-xs pr-3 appearance-none truncate"
          >
            {AI_TOOLS.map(t => (
              <option key={t.id} value={t.id} className="text-[#242424] bg-white dark:bg-[#201F1E] dark:text-[#F3F2F1]">
                {t.name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 text-white/80 pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Notifications / Activity */}
        <button
          onClick={onOpenHistory}
          className="p-1.5 rounded hover:bg-white/10 text-white relative transition-colors"
          title="Audit History & Activity"
        >
          <Bell className="w-4 h-4" />
          {historyCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#F9A825] rounded-full ring-2 ring-[#0078D4]" />
          )}
        </button>

        {/* Theme Toggle (Light / Dark) */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-1.5 rounded hover:bg-white/10 text-white transition-colors"
          title={darkMode ? 'Switch to Fluent Light Theme' : 'Switch to Windows 11 Dark Theme'}
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Settings (visible on tablet/desktop, mobile accesses via avatar) */}
        <button
          onClick={onOpenSettings}
          className="hidden sm:inline-flex p-1.5 rounded hover:bg-white/10 text-white transition-colors"
          title="Settings & API Key"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* User Workspace Avatar Circle */}
        <div
          onClick={onOpenSettings}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#0078D4] flex items-center justify-center font-bold text-xs cursor-pointer shadow-xs hover:ring-2 hover:ring-white/50 transition-all relative shrink-0"
          title={`Active Workspace: ${userName} (${userRole}) - Click for Settings`}
        >
          <User className="w-4 h-4 text-[#0078D4]" />
          <span className="absolute bottom-0 right-0 w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#107C10] ring-1 ring-white" />
        </div>

      </div>

    </header>
  );
}
