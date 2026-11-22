import React, { useState, useEffect } from 'react';
import { 
  X, Play, Copy, Check, Download, Sparkles, 
  RefreshCw, Bot, AlertTriangle, KeyRound 
} from 'lucide-react';
import { marked } from 'marked';
import { runDirectAiPrompt } from '../utils/aiRunner';
import { copyToClipboard } from '../utils/aiTools';

export function DirectRunnerModal({
  isOpen,
  onClose,
  prompt,
  apiKey,
  onOpenSettings
}) {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [modelInfo, setModelInfo] = useState('');

  useEffect(() => {
    if (isOpen && prompt && !output) {
      handleRunPrompt();
    }
  }, [isOpen]);

  const handleRunPrompt = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setOutput('');

    try {
      const res = await runDirectAiPrompt({
        prompt,
        apiKey,
        model: 'gemini-2.0-flash'
      });
      setOutput(res.text);
      setModelInfo(res.model);
    } catch (err) {
      setError(err.message || 'Failed to generate output.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyOutput = async () => {
    if (!output) return;
    const ok = await copyToClipboard(output);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai_output_${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-[#252423] rounded-[6px] border border-[#E1E1E1] dark:border-[#383838] shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Fluent Modal Header */}
        <div className="h-12 px-5 border-b border-[#E1E1E1] dark:border-[#383838] flex items-center justify-between bg-[#FAFAFA] dark:bg-[#201F1E]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-[4px] bg-[#EAF4FC] dark:bg-[#1A344D] text-[#0078D4] flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#242424] dark:text-[#F3F2F1] leading-tight">
                In-App AI Execution Output
              </h3>
              <p className="text-[11px] text-[#616161] dark:text-[#A19F9D]">
                {modelInfo ? `Engine: ${modelInfo}` : 'Direct execution result'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!apiKey && (
              <button
                onClick={onOpenSettings}
                className="text-xs px-2.5 py-1 rounded-[4px] border border-[#F9A825]/40 bg-[#FFFDF5] dark:bg-[#24211A] text-[#797673] dark:text-[#EAA300] flex items-center gap-1 font-semibold"
                title="Add Gemini API Key for live AI generation"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Add Free API Key</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1 rounded text-[#616161] hover:text-[#242424] dark:hover:text-[#F3F2F1] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body / Output Area */}
        <div className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-4 text-xs sm:text-sm">
          
          {loading && (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full border-3 border-[#0078D4] border-t-transparent animate-spin mb-4" />
              <p className="font-semibold text-[#242424] dark:text-[#F3F2F1]">
                Generating AI Output...
              </p>
              <p className="text-xs text-[#616161] dark:text-[#A19F9D] mt-1 max-w-sm">
                Processing prompt variables and compiling response.
              </p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-[4px] border border-[#D13438]/30 bg-[#FDE7E9] dark:bg-[#3D1418] text-[#D13438] text-xs">
              <div className="flex items-center gap-2 font-bold mb-1">
                <AlertTriangle className="w-4 h-4" />
                <span>Execution Error</span>
              </div>
              <p>{error}</p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={handleRunPrompt}
                  className="h-7 px-3 rounded-[3px] bg-[#D13438] text-white font-semibold text-xs"
                >
                  Retry
                </button>
                <button
                  onClick={onOpenSettings}
                  className="h-7 px-3 rounded-[3px] bg-white border border-[#D13438]/40 text-[#D13438] font-semibold text-xs"
                >
                  Check API Key
                </button>
              </div>
            </div>
          )}

          {output && (
            <div 
              className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: marked.parse(output) }}
            />
          )}

        </div>

        {/* Modal Footer Actions */}
        {output && (
          <div className="h-12 px-5 border-t border-[#E1E1E1] dark:border-[#383838] bg-[#FAFAFA] dark:bg-[#201F1E] flex items-center justify-between">
            <button
              onClick={handleRunPrompt}
              disabled={loading}
              className="h-8 px-2.5 text-xs font-semibold rounded-[4px] text-[#616161] dark:text-[#A19F9D] hover:bg-[#F3F2F1] dark:hover:bg-[#2D2C2B] flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Regenerate</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="h-8 px-3 text-xs font-semibold rounded-[4px] border border-[#E1E1E1] dark:border-[#383838] bg-white dark:bg-[#292827] text-[#242424] dark:text-[#F3F2F1] hover:bg-[#F3F2F1] flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#0078D4]" />
                <span>Download .md</span>
              </button>

              <button
                onClick={handleCopyOutput}
                className="h-8 px-4 text-xs font-semibold rounded-[4px] bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Output!' : 'Copy Output'}</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
