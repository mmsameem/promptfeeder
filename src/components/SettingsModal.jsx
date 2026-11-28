import React, { useState } from 'react';
import { X, Settings, KeyRound, ExternalLink, Bot, Check, Info, ShieldCheck, Sun, Moon, User, Mail, Phone } from 'lucide-react';
import { AI_TOOLS } from '../utils/aiTools';

export function SettingsModal({
  isOpen,
  onClose,
  apiKey,
  setApiKey,
  preferredToolId,
  setPreferredToolId,
  darkMode,
  setDarkMode,
  userName = 'Educator',
  setUserName,
  userRole = 'Active Session',
  setUserRole
}) {
  const [localKey, setLocalKey] = useState(apiKey || '');
  const [localUserName, setLocalUserName] = useState(userName || 'Educator');
  const [localUserRole, setLocalUserRole] = useState(userRole || 'Active Session');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    // Save API Key
    setApiKey(localKey.trim());
    localStorage.setItem('prompt_feeder_gemini_key', localKey.trim());

    // Save User Profile
    if (setUserName) {
      const cleanName = localUserName.trim() || 'Educator';
      setUserName(cleanName);
      localStorage.setItem('prompt_feeder_user_name', cleanName);
    }
    if (setUserRole) {
      const cleanRole = localUserRole.trim() || 'Active Session';
      setUserRole(cleanRole);
      localStorage.setItem('prompt_feeder_user_role', cleanRole);
    }

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Fluent Modal Header */}
        <div className="h-12 px-5 border-b border-[#E1E1E1] dark:border-[#383838] flex items-center justify-between bg-[#FAFAFA] dark:bg-[#201F1E]">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#0078D4]" />
            <h3 className="font-bold text-sm text-[#242424] dark:text-[#F3F2F1]">
              Settings & Workspace Configuration
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-[#616161] hover:text-[#242424] dark:hover:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4 text-xs">
          
          {/* User Workspace Profile */}
          <div className="space-y-1.5">
            <label className="font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#0078D4]" />
              <span>User Profile (Your Workspace)</span>
            </label>
            <p className="text-[#616161] dark:text-[#A19F9D]">
              Customize your profile name and designation. Stored locally in your browser session.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div>
                <span className="text-[11px] font-semibold text-[#616161] dark:text-[#A19F9D] block mb-1">
                  Your Display Name:
                </span>
                <input
                  type="text"
                  value={localUserName}
                  onChange={(e) => setLocalUserName(e.target.value)}
                  placeholder="e.g. Educator, Teacher John, Researcher"
                  className="w-full h-9 px-3 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] font-medium"
                />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-[#616161] dark:text-[#A19F9D] block mb-1">
                  Role / Organization:
                </span>
                <input
                  type="text"
                  value={localUserRole}
                  onChange={(e) => setLocalUserRole(e.target.value)}
                  placeholder="e.g. Science Educator, Active Session, Trainer"
                  className="w-full h-9 px-3 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] font-medium"
                />
              </div>
            </div>
          </div>

          {/* Default Tool Selection */}
          <div className="space-y-1.5 pt-3 border-t border-[#E1E1E1] dark:border-[#383838]">
            <label className="font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-[#0078D4]" />
              <span>Default Target AI Dispatcher</span>
            </label>
            <p className="text-[#616161] dark:text-[#A19F9D]">
              Specifies the primary AI tool opened by the CommandBar "Launch" button.
            </p>
            <select
              value={preferredToolId}
              onChange={(e) => {
                setPreferredToolId(e.target.value);
                localStorage.setItem('prompt_feeder_preferred_tool', e.target.value);
              }}
              className="w-full h-9 px-3 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] font-medium"
            >
              {AI_TOOLS.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.provider})
                </option>
              ))}
            </select>
          </div>

          {/* Theme Appearance Setting */}
          <div className="space-y-1.5 pt-3 border-t border-[#E1E1E1] dark:border-[#383838]">
            <label className="font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-1.5">
              {darkMode ? <Moon className="w-4 h-4 text-[#0078D4]" /> : <Sun className="w-4 h-4 text-[#F9A825]" />}
              <span>Theme Appearance</span>
            </label>
            <p className="text-[#616161] dark:text-[#A19F9D]">
              Switch between Light Mode and Dark Mode interface styles.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDarkMode(false)}
                className={`h-9 px-3 rounded-[4px] border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                  !darkMode
                    ? 'border-[#0078D4] bg-[#EAF4FC] text-[#0078D4] font-bold ring-1 ring-[#0078D4]'
                    : 'border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] hover:bg-[#F3F2F1]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-[#F9A825]" />
                <span>Light Theme</span>
                {!darkMode && <Check className="w-3.5 h-3.5 ml-auto text-[#0078D4]" />}
              </button>
              <button
                type="button"
                onClick={() => setDarkMode(true)}
                className={`h-9 px-3 rounded-[4px] border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                  darkMode
                    ? 'border-[#0078D4] bg-[#1A344D] text-[#2899F5] font-bold ring-1 ring-[#0078D4]'
                    : 'border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] hover:bg-[#F3F2F1]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#2899F5]" />
                <span>Dark Theme</span>
                {darkMode && <Check className="w-3.5 h-3.5 ml-auto text-[#2899F5]" />}
              </button>
            </div>
          </div>

          {/* Gemini API Key for Direct Runner */}
          <div className="space-y-1.5 pt-3 border-t border-[#E1E1E1] dark:border-[#383838]">
            <div className="flex items-center justify-between">
              <label className="font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-[#0078D4]" />
                <span>Google Gemini API Key (Optional)</span>
              </label>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[#0078D4] dark:text-[#2899F5] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Get Free Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <p className="text-[#616161] dark:text-[#A19F9D]">
              Only required if you want to execute prompt completions directly inside this web app without switching tabs.
            </p>

            <input
              type="password"
              value={localKey}
              onChange={(e) => setLocalKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full h-9 px-3 font-mono rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4]"
            />

            <div className="flex items-center gap-1.5 text-[11px] text-[#616161] dark:text-[#A19F9D] pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#107C10] shrink-0" />
              <span>Keys are stored strictly in local browser storage and never transmitted to external servers.</span>
            </div>
          </div>

          {/* Attribution & Institutional Info */}
          <div className="p-3.5 rounded-[4px] bg-[#FAFAFA] dark:bg-[#201F1E] border border-[#E1E1E1] dark:border-[#383838] space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-[#0078D4] dark:text-[#2899F5]">
              <Info className="w-4 h-4" />
              <span>Author Credits & Institutional Framework</span>
            </div>
            <p className="text-[#616161] dark:text-[#A19F9D] leading-relaxed text-[11px]">
              Prompt bank curated & engineered based on the <em>AI Prompt Bank for Teachers</em> and the <em>AI Educator Playbook</em> by <strong>M. M. Sameem</strong> (Teacher & Digital Transformation Trainer). Developed by <strong>MindSoft Tech</strong> using Microsoft Fluent 2 Design principles.
            </p>
          </div>

          {/* Trainer Contact & Direct Inquiries */}
          <div className="p-3.5 rounded-[4px] bg-[#EAF4FC]/60 dark:bg-[#1A344D]/40 border border-[#0078D4]/30 space-y-2">
            <div className="font-bold flex items-center justify-between text-[#0078D4] dark:text-[#2899F5]">
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#0078D4]" />
                <span>Trainer Contact & Inquiries</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#0078D4] text-white font-semibold">
                Direct Contact
              </span>
            </div>
            <p className="text-[#616161] dark:text-[#A19F9D] text-[11px] leading-relaxed">
              For teacher training workshops, school programs, consulting, or prompt requests:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5 text-xs">
              <a
                href="mailto:sameemict@gmail.com"
                className="flex items-center gap-2.5 p-2 rounded bg-white dark:bg-[#201F1E] border border-[#E1E1E1] dark:border-[#383838] hover:border-[#0078D4] text-[#242424] dark:text-[#F3F2F1] hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors"
              >
                <div className="w-6 h-6 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-[#616161] dark:text-[#A19F9D] block">Email</span>
                  <span className="font-semibold truncate block">sameemict@gmail.com</span>
                </div>
              </a>

              <a
                href="tel:+94787515159"
                className="flex items-center gap-2.5 p-2 rounded bg-white dark:bg-[#201F1E] border border-[#E1E1E1] dark:border-[#383838] hover:border-[#0078D4] text-[#242424] dark:text-[#F3F2F1] hover:text-[#0078D4] dark:hover:text-[#2899F5] transition-colors"
              >
                <div className="w-6 h-6 rounded bg-[#DFF6DD] dark:bg-[#1C3B2B] text-[#107C10] flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-[#616161] dark:text-[#A19F9D] block">Phone / WhatsApp</span>
                  <span className="font-semibold truncate block">+94 78 751 5159</span>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Fluent Modal Footer */}
        <div className="h-12 px-5 border-t border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="h-8 px-3 text-xs font-semibold rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#323130] transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="h-8 px-4 text-xs font-semibold rounded-[4px] bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : null}
            <span>{saved ? 'Saved!' : 'Save Preferences'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
