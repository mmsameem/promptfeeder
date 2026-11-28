import React, { useState, useMemo } from 'react';
import { 
  FileEdit, BookOpen, Bookmark, Plus, Search, 
  Trash2, Download, Upload, Check, Sparkles,
  ChevronRight, Tag, Layers
} from 'lucide-react';
import { DEFAULT_PROMPTS } from '../data/defaultPrompts';
import { extractVariables } from '../utils/parser';

export function PromptSelector({
  activeTab,
  setActiveTab,
  rawPromptText,
  setRawPromptText,
  promptTitle,
  setPromptTitle,
  savedTemplates,
  setSavedTemplates,
  onSelectPrompt,
  detectedVariables
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Categories list
  const categories = useMemo(() => {
    const set = new Set(DEFAULT_PROMPTS.map(p => p.category));
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered prompt bank
  const filteredPrompts = useMemo(() => {
    return DEFAULT_PROMPTS.filter(p => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchQuery = !searchQuery.trim() || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.corePrompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.useWhen && p.useWhen.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  // Insert tag helper in custom prompt textarea
  const handleInsertTag = (tag) => {
    const textarea = document.getElementById('custom-prompt-textarea');
    if (!textarea) {
      setRawPromptText(prev => prev + ` [${tag}]`);
      return;
    }
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = rawPromptText;
    const insertText = `[${tag}]`;
    const newText = text.substring(0, start) + insertText + text.substring(end);
    setRawPromptText(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + insertText.length, start + insertText.length);
    }, 10);
  };

  // Save current prompt as a custom template
  const handleSaveCustomTemplate = () => {
    if (!rawPromptText.trim()) return;
    const newTemplate = {
      id: Date.now(),
      title: promptTitle.trim() || `Custom Template (${new Date().toLocaleDateString()})`,
      category: 'Custom Templates',
      useWhen: 'User custom template',
      trainerTip: '',
      corePrompt: rawPromptText,
      variables: detectedVariables.map(v => v.cleanKey)
    };
    const updated = [newTemplate, ...savedTemplates];
    setSavedTemplates(updated);
    localStorage.setItem('prompt_feeder_saved_templates', JSON.stringify(updated));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Delete saved template
  const handleDeleteTemplate = (id, e) => {
    e.stopPropagation();
    const updated = savedTemplates.filter(t => t.id !== id);
    setSavedTemplates(updated);
    localStorage.setItem('prompt_feeder_saved_templates', JSON.stringify(updated));
  };

  // Export templates as JSON
  const handleExportTemplates = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(savedTemplates, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `prompt_templates_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import templates from JSON
  const handleImportTemplates = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result);
        if (Array.isArray(imported)) {
          const merged = [...imported, ...savedTemplates];
          setSavedTemplates(merged);
          localStorage.setItem('prompt_feeder_saved_templates', JSON.stringify(merged));
          alert(`Successfully imported ${imported.length} prompt templates!`);
        }
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs overflow-hidden flex flex-col h-full transition-all">
      
      {/* Microsoft Fluent Pivot Tab Navigation */}
      <div className="px-3 sm:px-4 border-b border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setActiveTab('paste')}
            className={`py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all shrink-0 ${
              activeTab === 'paste'
                ? 'border-[#0078D4] text-[#0078D4] dark:text-[#2899F5]'
                : 'border-transparent text-[#616161] dark:text-[#A19F9D] hover:text-[#242424] dark:hover:text-[#F3F2F1]'
            }`}
          >
            <FileEdit className="w-3.5 h-3.5" />
            <span>Editor</span>
          </button>

          <button
            onClick={() => setActiveTab('bank')}
            className={`py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all shrink-0 ${
              activeTab === 'bank'
                ? 'border-[#0078D4] text-[#0078D4] dark:text-[#2899F5]'
                : 'border-transparent text-[#616161] dark:text-[#A19F9D] hover:text-[#242424] dark:hover:text-[#F3F2F1]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bank ({DEFAULT_PROMPTS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`py-2.5 sm:py-3 px-2.5 sm:px-3.5 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all shrink-0 ${
              activeTab === 'saved'
                ? 'border-[#0078D4] text-[#0078D4] dark:text-[#2899F5]'
                : 'border-transparent text-[#616161] dark:text-[#A19F9D] hover:text-[#242424] dark:hover:text-[#F3F2F1]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved ({savedTemplates.length})</span>
          </button>
        </div>

        {detectedVariables.length > 0 && activeTab === 'paste' && (
          <span className="text-[11px] font-semibold text-[#0078D4] dark:text-[#2899F5] px-2 py-0.5 rounded bg-[#EAF4FC] dark:bg-[#1A344D] shrink-0 hidden md:inline-block">
            {detectedVariables.length} Placeholders
          </span>
        )}
      </div>

      {/* TAB 1: PASTE / EDIT PROMPT */}
      {activeTab === 'paste' && (
        <div className="p-4 flex flex-col flex-1 gap-3">
          
          {/* Title Row */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={promptTitle}
              onChange={(e) => setPromptTitle(e.target.value)}
              placeholder="Prompt Title (e.g. Grade 8 Science Lesson Plan)"
              className="flex-1 h-9 px-3 text-xs sm:text-sm font-medium rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4]"
            />
            
            <button
              onClick={handleSaveCustomTemplate}
              disabled={!rawPromptText.trim()}
              className="h-9 px-3 text-xs font-semibold rounded-[4px] bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] border border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] dark:hover:bg-[#323130] active:bg-[#EDEBE9] disabled:opacity-40 flex items-center gap-1.5 transition-colors shrink-0 shadow-2xs"
              title="Save to My Templates"
            >
              {saveSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#107C10]" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5 text-[#0078D4]" />
                  <span>Save Template</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Insert Variable Tags Toolbar (Fluent Tag Style) */}
          <div className="flex items-center flex-wrap gap-1.5 bg-[#FAFAFA] dark:bg-[#201F1E] p-2 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838]">
            <span className="text-[11px] font-semibold text-[#616161] dark:text-[#A19F9D] flex items-center gap-1 mr-1">
              <Tag className="w-3 h-3 text-[#0078D4]" /> Insert Variable:
            </span>
            {['grade', 'subject', 'topic', 'duration', 'language', 'audience', 'extract'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleInsertTag(tag)}
                className="text-[11px] font-mono px-2 py-0.5 rounded-[3px] bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] hover:bg-[#EAF4FC] dark:hover:bg-[#1A344D] hover:text-[#0078D4] hover:border-[#0078D4] border border-[#E1E1E1] dark:border-[#383838] transition-colors flex items-center gap-0.5 shadow-2xs"
                title={`Insert [${tag}] variable`}
              >
                <Plus className="w-2.5 h-2.5 text-[#0078D4]" />
                <span>[{tag}]</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                const customTag = prompt('Enter variable name (e.g. competency, rubric):');
                if (customTag && customTag.trim()) {
                  handleInsertTag(customTag.trim());
                }
              }}
              className="text-[11px] font-medium px-2 py-0.5 rounded-[3px] bg-white dark:bg-[#292827] text-[#616161] dark:text-[#A19F9D] hover:bg-[#F3F2F1] border border-dashed border-[#C8C6C4] dark:border-[#484644]"
            >
              + Custom
            </button>
          </div>

          {/* Prompt Editor Textarea */}
          <div className="relative flex-1 min-h-[220px]">
            <textarea
              id="custom-prompt-textarea"
              value={rawPromptText}
              onChange={(e) => setRawPromptText(e.target.value)}
              placeholder="Paste or write your prompt template here...&#10;&#10;Tip: Put square brackets [bracket] or double curly brackets {{curly}} around variables you want to feed data into, e.g.:&#10;Act as an experienced Sri Lankan [grade] [subject] teacher. Prepare a [duration]-minute lesson on [topic] for [language] medium learners..."
              className="w-full h-full min-h-[220px] p-3 text-xs sm:text-sm font-mono leading-relaxed rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] dark:placeholder:text-[#A19F9D] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] resize-y"
            />
          </div>

          {/* Status Bar */}
          <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#A19F9D] px-1 pt-0.5">
            <div className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#0078D4]" />
              <span>
                Detected Variables: <strong className="text-[#242424] dark:text-[#F3F2F1] font-bold">{detectedVariables.length}</strong>
              </span>
            </div>
            {rawPromptText.trim() && (
              <button
                onClick={() => {
                  if (confirm('Clear the current prompt text?')) {
                    setRawPromptText('');
                    setPromptTitle('');
                  }
                }}
                className="text-xs font-semibold text-[#D13438] hover:underline"
              >
                Clear Prompt
              </button>
            )}
          </div>

        </div>
      )}

      {/* TAB 2: PROMPT BANK (BUILT-IN PROMPTS) */}
      {activeTab === 'bank' && (
        <div className="p-4 flex flex-col flex-1 gap-3 overflow-hidden">
          
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#616161] dark:text-[#A19F9D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${DEFAULT_PROMPTS.length} prompts (e.g. video script, lesson plan, quiz, HTML game)...`}
              className="w-full h-9 pl-9 pr-3 text-xs rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4]"
            />
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-[4px] text-xs font-semibold whitespace-nowrap transition-colors border ${
                  selectedCategory === cat
                    ? 'bg-[#0078D4] text-white border-[#0078D4]'
                    : 'bg-white dark:bg-[#252423] text-[#242424] dark:text-[#F3F2F1] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Prompts list */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[440px]">
            {filteredPrompts.length === 0 ? (
              <div className="text-center py-12 text-[#616161] dark:text-[#A19F9D] text-xs">
                No matching prompts found for "{searchQuery}".
              </div>
            ) : (
              filteredPrompts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectPrompt(p)}
                  className="p-3 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] hover:border-[#0078D4] hover:bg-white dark:hover:bg-[#292827] cursor-pointer transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#242424] dark:text-[#F3F2F1] group-hover:text-[#0078D4] dark:group-hover:text-[#2899F5] leading-snug">
                      {p.title}
                    </h4>
                    <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] shrink-0">
                      {p.variables.length} vars
                    </span>
                  </div>

                  {p.useWhen && (
                    <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 line-clamp-2 leading-relaxed">
                      <span className="font-semibold text-[#242424] dark:text-[#F3F2F1]">Use when:</span> {p.useWhen}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-1 mt-2">
                    {p.variables.slice(0, 4).map((v, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white dark:bg-[#252423] border border-[#E1E1E1] dark:border-[#383838] text-[#616161] dark:text-[#A19F9D]"
                      >
                        [{v}]
                      </span>
                    ))}
                    {p.variables.length > 4 && (
                      <span className="text-[10px] text-[#A19F9D] font-medium">
                        +{p.variables.length - 4} more
                      </span>
                    )}

                    <span className="ml-auto text-[11px] font-semibold text-[#0078D4] dark:text-[#2899F5] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                      <span>Load in Studio</span>
                      <ChevronRight className="w-3.5 h-3.5 inline" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      )}

      {/* TAB 3: SAVED TEMPLATES */}
      {activeTab === 'saved' && (
        <div className="p-4 flex flex-col flex-1 gap-3 overflow-hidden">
          
          <div className="flex items-center justify-between pb-1 border-b border-[#E1E1E1] dark:border-[#383838]">
            <span className="text-xs font-bold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider">
              Saved Custom Templates ({savedTemplates.length})
            </span>
            <div className="flex items-center gap-1.5">
              <label className="h-7 px-2 text-xs font-semibold rounded-[4px] bg-white dark:bg-[#292827] border border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] cursor-pointer flex items-center gap-1">
                <Upload className="w-3 h-3 text-[#0078D4]" />
                <span>Import JSON</span>
                <input type="file" accept=".json" onChange={handleImportTemplates} className="hidden" />
              </label>
              {savedTemplates.length > 0 && (
                <button
                  onClick={handleExportTemplates}
                  className="h-7 px-2 text-xs font-semibold rounded-[4px] bg-white dark:bg-[#292827] border border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1] flex items-center gap-1"
                >
                  <Download className="w-3 h-3 text-[#0078D4]" />
                  <span>Export</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[440px]">
            {savedTemplates.length === 0 ? (
              <div className="text-center py-14 text-[#616161] dark:text-[#A19F9D] text-xs">
                <Bookmark className="w-8 h-8 mx-auto mb-2 text-[#C8C6C4] dark:text-[#484644]" />
                <p className="font-semibold text-[#242424] dark:text-[#F3F2F1]">No custom templates saved yet</p>
                <p className="text-[11px] mt-1 max-w-xs mx-auto">
                  Type or paste a prompt in the Editor tab and click "Save Template" to store it here.
                </p>
              </div>
            ) : (
              savedTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => onSelectPrompt(template)}
                  className="p-3 rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] hover:border-[#0078D4] cursor-pointer transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#242424] dark:text-[#F3F2F1] group-hover:text-[#0078D4] dark:group-hover:text-[#2899F5]">
                      {template.title}
                    </h4>
                    <button
                      onClick={(e) => handleDeleteTemplate(template.id, e)}
                      className="text-[#616161] hover:text-[#D13438] p-1 rounded transition-colors"
                      title="Delete Template"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 line-clamp-2 font-mono">
                    {template.corePrompt}
                  </p>
                </div>
              ))
            )}
          </div>

        </div>
      )}

    </div>
  );
}
