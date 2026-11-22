import React, { useRef } from 'react';
import { 
  Sparkles, RotateCcw, CheckCircle2, AlertCircle, 
  Upload, ChevronDown, SlidersHorizontal, FileText, Check 
} from 'lucide-react';
import { inferFieldType, getFieldSuggestions, getSampleValue } from '../utils/parser';

export function VariableForm({
  variables,
  values,
  onChangeVariable,
  onFillSampleData,
  onClearValues
}) {
  const fileInputRefs = useRef({});

  // Calculation of completion status
  const totalVars = variables.length;
  const filledCount = variables.filter(v => {
    const val = values[v.id];
    return val !== undefined && val !== null && String(val).trim() !== '';
  }).length;
  const percentage = totalVars > 0 ? Math.round((filledCount / totalVars) * 100) : 0;

  // Handle file upload for textareas (e.g. syllabus extract or student work)
  const handleFileUpload = (varId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      if (text) {
        onChangeVariable(varId, text);
      }
    };
    reader.readAsText(file);
  };

  if (variables.length === 0) {
    return (
      <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] p-8 shadow-xs flex flex-col items-center justify-center text-center h-full min-h-[300px]">
        <div className="w-10 h-10 rounded-[4px] bg-[#EAF4FC] dark:bg-[#1A344D] flex items-center justify-center text-[#0078D4] mb-3">
          <SlidersHorizontal className="w-5 h-5" />
        </div>
        <h3 className="text-sm font-bold text-[#242424] dark:text-[#F3F2F1]">
          No Input Placeholders Detected
        </h3>
        <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1.5 max-w-sm leading-relaxed">
          Select a model prompt from the <strong className="text-[#0078D4] dark:text-[#2899F5]">Bank</strong> or add placeholders using brackets like <code className="bg-[#F3F2F1] dark:bg-[#201F1E] px-1 py-0.5 rounded text-[#0078D4] font-mono">[grade]</code> or <code className="bg-[#F3F2F1] dark:bg-[#201F1E] px-1 py-0.5 rounded text-[#0078D4] font-mono">[topic]</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-xs overflow-hidden flex flex-col h-full transition-all">
      
      {/* Header & Controls */}
      <div className="p-3.5 sm:p-4 border-b border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E]">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-xs sm:text-sm text-[#242424] dark:text-[#F3F2F1]">
              Feed Required Data Only
            </h3>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[3px] bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4]">
              {filledCount}/{totalVars} Completed ({percentage}%)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onFillSampleData}
              className="h-7 px-2 text-xs font-semibold rounded-[4px] bg-white dark:bg-[#292827] text-[#0078D4] dark:text-[#2899F5] border border-[#0078D4]/40 hover:bg-[#EAF4FC] dark:hover:bg-[#1A344D] transition-colors flex items-center gap-1 shadow-2xs"
              title="Populate test data for all fields"
            >
              <Sparkles className="w-3 h-3 text-[#0078D4]" />
              <span>Fill Sample Data</span>
            </button>

            <button
              type="button"
              onClick={onClearValues}
              className="h-7 px-2 text-xs font-medium rounded-[4px] text-[#616161] dark:text-[#A19F9D] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] hover:text-[#242424] transition-colors flex items-center gap-1"
              title="Clear all fields"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Fluent Progress Bar */}
        <div className="w-full bg-[#EDEBE9] dark:bg-[#383838] h-1.5 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 rounded-full ${
              percentage === 100 
                ? 'bg-[#107C10]' 
                : 'bg-[#0078D4]'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Form Fields List */}
      <div className="p-3.5 sm:p-4 flex-1 overflow-y-auto space-y-3 max-h-[580px]">
        {variables.map((variable) => {
          const varId = variable.id;
          const val = values[varId] || '';
          const isFilled = String(val).trim().length > 0;
          const suggestions = variable.suggestions || getFieldSuggestions(variable.cleanKey);
          const fieldType = variable.fieldType || inferFieldType(variable.cleanKey);

          return (
            <div
              key={varId}
              className={`p-3 rounded-[4px] border transition-all ${
                isFilled
                  ? 'border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#252423]'
                  : 'border-[#F9A825]/40 dark:border-[#F9A825]/30 bg-[#FFFDF5] dark:bg-[#24211A]'
              }`}
            >
              {/* Field Label & Badge */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label className="text-xs font-bold text-[#242424] dark:text-[#F3F2F1] flex items-center gap-1.5">
                  {isFilled ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#107C10] shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-[#F9A825] shrink-0" />
                  )}
                  <span>{variable.label}</span>
                </label>
                
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#F3F2F1] dark:bg-[#201F1E] text-[#616161] dark:text-[#A19F9D] border border-[#E1E1E1] dark:border-[#383838]">
                  [{variable.cleanKey}]
                </span>
              </div>

              {/* Dynamic Input Control */}
              {fieldType === 'textarea' ? (
                <div className="space-y-1.5">
                  <textarea
                    rows={3}
                    value={val}
                    onChange={(e) => onChangeVariable(varId, e.target.value)}
                    placeholder={`Enter or paste ${variable.label.toLowerCase()}...`}
                    className="w-full p-2.5 text-xs sm:text-sm font-sans rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] dark:placeholder:text-[#A19F9D] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] leading-relaxed"
                  />
                  
                  {/* File Upload helper for large extracts */}
                  <div className="flex items-center justify-between text-xs text-[#616161] dark:text-[#A19F9D]">
                    <span className="text-[11px]">
                      {val.length > 0 ? `${val.length} chars entered` : 'Paste syllabus extract, notes, or textbook text'}
                    </span>
                    <label className="cursor-pointer text-[#0078D4] dark:text-[#2899F5] hover:underline font-semibold flex items-center gap-1 text-[11px]">
                      <Upload className="w-3 h-3" />
                      <span>Upload .txt file</span>
                      <input
                        type="file"
                        accept=".txt,.md,.json"
                        onChange={(e) => handleFileUpload(varId, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : fieldType === 'grade-select' ? (
                <div className="space-y-1.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="relative">
                      <select
                        value={val}
                        onChange={(e) => onChangeVariable(varId, e.target.value)}
                        className="w-full h-9 px-2.5 text-xs font-medium rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] appearance-none pr-8 cursor-pointer"
                      >
                        <option value="">-- Choose Grade --</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(g => (
                          <option key={g} value={`Grade ${g}`}>Grade {g}</option>
                        ))}
                        <option value="Primary (Grades 1-5)">Primary (Grades 1-5)</option>
                        <option value="Junior Secondary (Grades 6-9)">Junior Secondary (Grades 6-9)</option>
                        <option value="Senior Secondary (O/L Grades 10-11)">Senior Secondary (O/L Grades 10-11)</option>
                        <option value="Collegiate (A/L Grades 12-13)">Collegiate (A/L Grades 12-13)</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-[#616161] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                    </div>

                    <input
                      type="text"
                      value={val}
                      onChange={(e) => onChangeVariable(varId, e.target.value)}
                      placeholder="Or type custom grade..."
                      className="w-full h-9 px-2.5 text-xs font-medium rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4]"
                    />
                  </div>
                </div>
              ) : fieldType === 'language-select' ? (
                <div className="space-y-1.5">
                  <div className="relative">
                    <select
                      value={val}
                      onChange={(e) => onChangeVariable(varId, e.target.value)}
                      className="w-full h-9 px-2.5 text-xs font-medium rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4] appearance-none pr-8 cursor-pointer"
                    >
                      <option value="">-- Choose Medium of Instruction --</option>
                      <option value="English">English</option>
                      <option value="Sinhala">Sinhala</option>
                      <option value="Tamil">Tamil</option>
                      <option value="Bilingual (Sinhala & English)">Bilingual (Sinhala & English)</option>
                      <option value="Bilingual (Tamil & English)">Bilingual (Tamil & English)</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#616161] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  {/* Quick pills */}
                  <div className="flex flex-wrap items-center gap-1 pt-0.5">
                    {['English', 'Sinhala', 'Tamil', 'Bilingual'].map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => onChangeVariable(varId, lang.includes('Bilingual') ? 'Bilingual (Sinhala & English)' : lang)}
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-[3px] border transition-all ${
                          val.includes(lang)
                            ? 'bg-[#0078D4] text-white border-[#0078D4]'
                            : 'bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#F3F2F1]'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Standard Text Input */
                <div className="space-y-1.5">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => onChangeVariable(varId, e.target.value)}
                    placeholder={`Enter ${variable.label.toLowerCase()}...`}
                    className="w-full h-9 px-2.5 text-xs font-medium rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#201F1E] text-[#242424] dark:text-[#F3F2F1] placeholder:text-[#616161] dark:placeholder:text-[#A19F9D] focus:outline-none focus:border-[#0078D4] focus:ring-1 focus:ring-[#0078D4]"
                  />

                  {/* Suggestion Chips */}
                  {suggestions && suggestions.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 pt-0.5">
                      <span className="text-[10px] font-semibold text-[#616161] dark:text-[#A19F9D] uppercase tracking-wider">
                        Presets:
                      </span>
                      {suggestions.slice(0, 5).map((sug, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => onChangeVariable(varId, sug)}
                          className={`text-[10px] font-medium px-1.5 py-0.2 rounded-[3px] border transition-colors ${
                            val === sug
                              ? 'bg-[#0078D4] text-white border-[#0078D4]'
                              : 'bg-white dark:bg-[#292827] text-[#616161] dark:text-[#A19F9D] border-[#E1E1E1] dark:border-[#383838] hover:bg-[#EAF4FC] hover:text-[#0078D4]'
                          }`}
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
