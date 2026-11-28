import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { 
  Check, AlertCircle, ArrowRight, ExternalLink,
  SlidersHorizontal, BookOpen, BarChart3, Bot, Menu
} from 'lucide-react';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CommandBar } from './components/CommandBar';
import { DashboardKpis } from './components/DashboardKpis';
import { PromptSelector } from './components/PromptSelector';
import { VariableForm } from './components/VariableForm';
import { PromptPreview } from './components/PromptPreview';
import { AiLauncherBar } from './components/AiLauncherBar';

import { RepositoryView } from './components/RepositoryView';
import { DashboardView } from './components/DashboardView';
import { AiHubView } from './components/AiHubView';

import { DirectRunnerModal } from './components/DirectRunnerModal';
import { HistoryModal } from './components/HistoryModal';
import { SettingsModal } from './components/SettingsModal';

import { DEFAULT_PROMPTS } from './data/defaultPrompts';
import { 
  extractVariables, 
  renderFinalPrompt, 
  tokenizePromptForPreview, 
  getSampleValue 
} from './utils/parser';
import { AI_TOOLS, copyToClipboard } from './utils/aiTools';

export function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('prompt_feeder_dark_mode');
    if (saved !== null) {
      return saved === 'true';
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Navigation view state: 'studio' | 'repository' | 'dashboard' | 'saved' | 'hub' | 'history'
  const [activeView, setActiveView] = useState('studio');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search query (global & local)
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Prompt & Variables state
  const [activeTab, setActiveTab] = useState('paste');
  const [promptTitle, setPromptTitle] = useState(DEFAULT_PROMPTS[0]?.title || 'Curriculum-aligned lesson plan');
  const [rawPromptText, setRawPromptText] = useState(DEFAULT_PROMPTS[0]?.corePrompt || '');
  const [variableValues, setVariableValues] = useState({
    grade: 'Grade 8',
    subject: 'Science',
    duration: '40',
    topic: 'Photosynthesis & Leaf Respiration',
    language: 'English'
  });

  // Storage states
  const [savedTemplates, setSavedTemplates] = useState(() => {
    try {
      const saved = localStorage.getItem('prompt_feeder_saved_templates');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const hist = localStorage.getItem('prompt_feeder_history');
      return hist ? JSON.parse(hist) : [];
    } catch {
      return [];
    }
  });

  const [preferredToolId, setPreferredToolId] = useState(() => {
    return localStorage.getItem('prompt_feeder_preferred_tool') || 'copilot';
  });

  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem('prompt_feeder_gemini_key') || '';
  });

  // User Profile Workspace State (Local to user session)
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('prompt_feeder_user_name') || 'Educator';
  });
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('prompt_feeder_user_role') || 'Active Session';
  });

  // Modals state
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDirectRunOpen, setIsDirectRunOpen] = useState(false);
  
  // Toast notification
  const [toast, setToast] = useState({ visible: false, message: '', toolName: '' });
  const [isCopiedCommandBar, setIsCopiedCommandBar] = useState(false);

  // Dark mode effect
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      root.style.colorScheme = 'dark';
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      root.style.colorScheme = 'light';
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('prompt_feeder_dark_mode', String(darkMode));
  }, [darkMode]);

  // Extract variables whenever rawPromptText changes
  const detectedVariables = useMemo(() => {
    return extractVariables(rawPromptText);
  }, [rawPromptText]);

  // Render finalized prompt with current variable values
  const renderedPrompt = useMemo(() => {
    return renderFinalPrompt(rawPromptText, variableValues);
  }, [rawPromptText, variableValues]);

  // Tokenize for visual highlighting
  const tokenizedPrompt = useMemo(() => {
    return tokenizePromptForPreview(rawPromptText, variableValues);
  }, [rawPromptText, variableValues]);

  // Preferred tool object
  const preferredTool = useMemo(() => {
    return AI_TOOLS.find(t => t.id === preferredToolId) || AI_TOOLS[0];
  }, [preferredToolId]);

  // Unfilled variables count
  const unfilledCount = useMemo(() => {
    return detectedVariables.filter(v => {
      const val = variableValues[v.id];
      return !val || String(val).trim() === '';
    }).length;
  }, [detectedVariables, variableValues]);

  // Handle changing a variable
  const handleChangeVariable = (varId, value) => {
    setVariableValues(prev => ({
      ...prev,
      [varId]: value
    }));
  };

  // Fill all variables with realistic sample data
  const handleFillSampleData = () => {
    const samples = {};
    for (const v of detectedVariables) {
      samples[v.id] = getSampleValue(v.cleanKey);
    }
    setVariableValues(samples);
  };

  // Clear all variable inputs
  const handleClearValues = () => {
    setVariableValues({});
  };

  // Select a prompt from bank or saved templates
  const handleSelectPrompt = (promptItem) => {
    setPromptTitle(promptItem.title);
    setRawPromptText(promptItem.corePrompt);
    // Pre-populate with samples
    const initialValues = {};
    const vars = extractVariables(promptItem.corePrompt);
    for (const v of vars) {
      initialValues[v.id] = getSampleValue(v.cleanKey);
    }
    setVariableValues(initialValues);
    setActiveTab('paste');
    setActiveView('studio'); // Return to studio
  };

  // Copy prompt to clipboard
  const handleCopyPrompt = async () => {
    if (!renderedPrompt.trim()) return;
    const ok = await copyToClipboard(renderedPrompt);
    if (ok) {
      setIsCopiedCommandBar(true);
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.85 }
      });
      setTimeout(() => setIsCopiedCommandBar(false), 2000);
    }
  };

  // Launch AI Tool action
  const handleLaunchTool = async (tool) => {
    if (!renderedPrompt.trim()) return;

    // 1. Copy prompt to clipboard
    await copyToClipboard(renderedPrompt);

    // 2. Confetti effect
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.85 }
    });

    // 3. Save to history
    const historyItem = {
      id: Date.now(),
      title: promptTitle || 'Custom Prompt',
      prompt: renderedPrompt,
      toolId: tool.id,
      toolName: tool.name,
      timestamp: new Date().toISOString()
    };
    const updatedHistory = [historyItem, ...history.slice(0, 29)];
    setHistory(updatedHistory);
    localStorage.setItem('prompt_feeder_history', JSON.stringify(updatedHistory));

    // 4. Trigger Toast banner (Microsoft Teams notification card style)
    setToast({
      visible: true,
      toolName: tool.name,
      message: tool.pasteTip || `Prompt copied! Paste with Ctrl+V in ${tool.name}.`
    });
    setTimeout(() => {
      setToast({ visible: false, message: '', toolName: '' });
    }, 6000);

    // 5. Open AI tool in new tab
    const url = tool.getUrl ? tool.getUrl(renderedPrompt) : tool.webUrl;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Reload history item
  const handleReloadHistoryItem = (item) => {
    setRawPromptText(item.prompt);
    setPromptTitle(item.title);
    setActiveTab('paste');
    setActiveView('studio');
  };

  // Clear history
  const handleClearHistory = () => {
    if (confirm('Clear all prompt history records?')) {
      setHistory([]);
      localStorage.removeItem('prompt_feeder_history');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#1B1A19] text-[#242424] dark:text-[#F3F2F1] flex flex-col font-sans selection:bg-[#0078D4] selection:text-white transition-colors duration-150">
      
      {/* Microsoft Teams Style Notification Card */}
      {toast.visible && (
        <div className="fixed top-16 right-5 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="bg-white dark:bg-[#252423] text-[#242424] dark:text-[#F3F2F1] p-3.5 rounded-[4px] shadow-2xl border-l-4 border-l-[#107C10] border border-[#E1E1E1] dark:border-[#383838] flex items-start gap-3 max-w-sm">
            <div className="w-6 h-6 rounded-full bg-[#DFF6DD] text-[#107C10] flex items-center justify-center shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-[#242424] dark:text-[#F3F2F1]">
                Dispatched to {toast.toolName}
              </div>
              <div className="text-[11px] text-[#616161] dark:text-[#A19F9D] mt-0.5 leading-snug">
                {toast.message}
              </div>
            </div>
            <button
              onClick={() => setToast({ visible: false, message: '', toolName: '' })}
              className="text-[#616161] hover:text-[#242424] text-xs font-bold p-0.5"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        preferredToolId={preferredToolId}
        setPreferredToolId={setPreferredToolId}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        searchQuery={globalSearchQuery}
        setSearchQuery={setGlobalSearchQuery}
        historyCount={history.length}
        onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
        isMobileMenuOpen={isMobileMenuOpen}
        userName={userName}
        userRole={userRole}
      />

      {/* Microsoft Fluent CommandBar & Breadcrumbs */}
      <CommandBar
        activeView={activeView}
        promptTitle={promptTitle}
        onFillSampleData={handleFillSampleData}
        onClearValues={handleClearValues}
        onSaveTemplate={() => {}}
        onCopyPrompt={handleCopyPrompt}
        onLaunchPreferred={() => handleLaunchTool(preferredTool)}
        onDirectRun={() => setIsDirectRunOpen(true)}
        preferredTool={preferredTool}
        isCopied={isCopiedCommandBar}
        canCopy={Boolean(renderedPrompt.trim())}
      />

      {/* App Body with Collapsible Microsoft Sidebar */}
      <div className="flex flex-1 w-full relative overflow-hidden">
        
        {/* Modern Collapsible Sidebar / Mobile Drawer */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          historyCount={history.length}
          savedCount={savedTemplates.length}
          onOpenSettings={() => setIsSettingsOpen(true)}
          isMobileOpen={isMobileMenuOpen}
          setIsMobileOpen={setIsMobileMenuOpen}
          userName={userName}
          userRole={userRole}
        />

        {/* Main Workspace Area (with extra bottom padding on mobile for the bottom bar) */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 lg:p-7 space-y-5 sm:space-y-6 pb-20 lg:pb-7">
          
          {/* VIEW 1: PROMPT STUDIO (The core active prompt builder & relayer) */}
          {activeView === 'studio' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              
              {/* Executive KPI Cards */}
              <DashboardKpis
                detectedVariables={detectedVariables}
                variableValues={variableValues}
                preferredTool={preferredTool}
                history={history}
              />

              {/* 2-Column Split: Prompt Source & Form (Left) vs Live Preview & Relayer (Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column (6 cols on lg) */}
                <div className="lg:col-span-6 flex flex-col gap-5">
                  <PromptSelector
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    rawPromptText={rawPromptText}
                    setRawPromptText={setRawPromptText}
                    promptTitle={promptTitle}
                    setPromptTitle={setPromptTitle}
                    savedTemplates={savedTemplates}
                    setSavedTemplates={setSavedTemplates}
                    onSelectPrompt={handleSelectPrompt}
                    detectedVariables={detectedVariables}
                  />

                  <VariableForm
                    variables={detectedVariables}
                    values={variableValues}
                    onChangeVariable={handleChangeVariable}
                    onFillSampleData={handleFillSampleData}
                    onClearValues={handleClearValues}
                  />
                </div>

                {/* Right Column (6 cols on lg, sticky) */}
                <div className="lg:col-span-6 flex flex-col gap-5 lg:sticky lg:top-4">
                  <PromptPreview
                    renderedPrompt={renderedPrompt}
                    tokenizedPrompt={tokenizedPrompt}
                    preferredTool={preferredTool}
                    onLaunchTool={handleLaunchTool}
                    onDirectRun={() => setIsDirectRunOpen(true)}
                    unfilledCount={unfilledCount}
                  />

                  <AiLauncherBar
                    onLaunchTool={handleLaunchTool}
                    preferredToolId={preferredToolId}
                    hasPrompt={Boolean(renderedPrompt.trim())}
                  />
                </div>

              </div>
            </div>
          )}

          {/* VIEW 2: PROMPT BANK REPOSITORY (All 71 prompts) */}
          {activeView === 'repository' && (
            <div className="max-w-7xl mx-auto">
              <RepositoryView
                onSelectPrompt={handleSelectPrompt}
                searchQuery={globalSearchQuery}
                setSearchQuery={setGlobalSearchQuery}
              />
            </div>
          )}

          {/* VIEW 3: KPI DASHBOARD */}
          {activeView === 'dashboard' && (
            <div className="max-w-7xl mx-auto">
              <DashboardView
                history={history}
                savedTemplates={savedTemplates}
                preferredTool={preferredTool}
                onOpenStudio={() => setActiveView('studio')}
                onReloadHistory={handleReloadHistoryItem}
              />
            </div>
          )}

          {/* VIEW 4: SAVED TEMPLATES */}
          {activeView === 'saved' && (
            <div className="max-w-7xl mx-auto">
              <PromptSelector
                activeTab="saved"
                setActiveTab={setActiveTab}
                rawPromptText={rawPromptText}
                setRawPromptText={setRawPromptText}
                promptTitle={promptTitle}
                setPromptTitle={setPromptTitle}
                savedTemplates={savedTemplates}
                setSavedTemplates={setSavedTemplates}
                onSelectPrompt={handleSelectPrompt}
                detectedVariables={detectedVariables}
              />
            </div>
          )}

          {/* VIEW 5: AI RELAY HUB */}
          {activeView === 'hub' && (
            <div className="max-w-7xl mx-auto">
              <AiHubView
                preferredToolId={preferredToolId}
                setPreferredToolId={setPreferredToolId}
                onLaunchTool={handleLaunchTool}
                renderedPrompt={renderedPrompt}
              />
            </div>
          )}

          {/* VIEW 6: AUDIT HISTORY */}
          {activeView === 'history' && (
            <div className="max-w-7xl mx-auto">
              <div className="bg-white dark:bg-[#252423] p-5 rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E1E1E1] dark:border-[#383838] mb-4">
                  <div>
                    <h2 className="text-base font-bold text-[#242424] dark:text-[#F3F2F1]">
                      Audit Trail & Execution Records ({history.length})
                    </h2>
                    <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-0.5">
                      Prompts compiled and launched to external AI models or executed via direct API.
                    </p>
                  </div>
                  {history.length > 0 && (
                    <button
                      onClick={handleClearHistory}
                      className="text-xs text-[#D13438] hover:underline font-semibold"
                    >
                      Clear Audit Log
                    </button>
                  )}
                </div>

                {history.length === 0 ? (
                  <div className="py-16 text-center text-xs text-[#616161] dark:text-[#A19F9D]">
                    No generation records recorded yet. Launch any prompt to start your audit trail.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleReloadHistoryItem(item)}
                        className="p-3.5 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] hover:border-[#0078D4] cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#242424] dark:text-[#F3F2F1]">
                            {item.title}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] font-semibold">
                            {item.toolName}
                          </span>
                        </div>
                        <p className="text-xs text-[#616161] dark:text-[#A19F9D] font-mono mt-1.5 line-clamp-2 bg-white dark:bg-[#252423] p-2 rounded border border-[#E1E1E1] dark:border-[#383838]">
                          {item.prompt}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-[#616161] dark:text-[#A19F9D] mt-2">
                          <span>{new Date(item.timestamp).toLocaleString()}</span>
                          <span className="text-[#0078D4] font-semibold hover:underline">
                            Load in Studio &rarr;
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] py-2.5 px-4 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#616161] dark:text-[#A19F9D]">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 justify-center sm:justify-start">
            <strong className="text-[#242424] dark:text-[#F3F2F1]">PromptFeeder</strong> &bull; MindSoft Tech &bull; Curated by M. M. Sameem
            <span className="hidden md:inline">&bull;</span>
            <a href="mailto:sameemict@gmail.com" className="hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors">
              sameemict@gmail.com
            </a>
            <span className="hidden md:inline">&bull;</span>
            <a href="tel:+94787515159" className="hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors">
              +94 78 751 5159
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveView('studio')} className="hover:text-[#0078D4]">Studio</button>
            <button onClick={() => setActiveView('repository')} className="hover:text-[#0078D4]">Bank ({DEFAULT_PROMPTS.length})</button>
            <button onClick={() => setActiveView('hub')} className="hover:text-[#0078D4]">AI Models</button>
            <button onClick={() => setIsSettingsOpen(true)} className="hover:text-[#0078D4]">Contact & Settings</button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <DirectRunnerModal
        isOpen={isDirectRunOpen}
        onClose={() => setIsDirectRunOpen(false)}
        prompt={renderedPrompt}
        apiKey={apiKey}
        onOpenSettings={() => {
          setIsDirectRunOpen(false);
          setIsSettingsOpen(true);
        }}
      />

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onReloadHistoryItem={handleReloadHistoryItem}
        onClearHistory={handleClearHistory}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
        preferredToolId={preferredToolId}
        setPreferredToolId={setPreferredToolId}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userName={userName}
        setUserName={setUserName}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Mobile Bottom Navigation Bar (Thumb-friendly phone navigation) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-14 bg-white dark:bg-[#201F1E] border-t border-[#E1E1E1] dark:border-[#383838] z-30 flex items-center justify-around px-1 shadow-lg select-none">
        <button
          onClick={() => setActiveView('studio')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold transition-colors ${
            activeView === 'studio'
              ? 'text-[#0078D4] dark:text-[#2899F5]'
              : 'text-[#616161] dark:text-[#A19F9D] hover:text-[#242424]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 mb-0.5" />
          <span>Studio</span>
        </button>

        <button
          onClick={() => setActiveView('repository')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold transition-colors relative ${
            activeView === 'repository'
              ? 'text-[#0078D4] dark:text-[#2899F5]'
              : 'text-[#616161] dark:text-[#A19F9D] hover:text-[#242424]'
          }`}
        >
          <BookOpen className="w-4 h-4 mb-0.5" />
          <span>Bank ({DEFAULT_PROMPTS.length})</span>
        </button>

        <button
          onClick={() => setActiveView('dashboard')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold transition-colors ${
            activeView === 'dashboard'
              ? 'text-[#0078D4] dark:text-[#2899F5]'
              : 'text-[#616161] dark:text-[#A19F9D] hover:text-[#242424]'
          }`}
        >
          <BarChart3 className="w-4 h-4 mb-0.5" />
          <span>KPIs</span>
        </button>

        <button
          onClick={() => setActiveView('hub')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold transition-colors ${
            activeView === 'hub'
              ? 'text-[#0078D4] dark:text-[#2899F5]'
              : 'text-[#616161] dark:text-[#A19F9D] hover:text-[#242424]'
          }`}
        >
          <Bot className="w-4 h-4 mb-0.5" />
          <span>AI Hub</span>
        </button>

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-[10px] font-semibold text-[#616161] dark:text-[#A19F9D] hover:text-[#242424] transition-colors"
        >
          <Menu className="w-4 h-4 mb-0.5" />
          <span>Menu</span>
        </button>
      </nav>

    </div>
  );
}

export default App;
