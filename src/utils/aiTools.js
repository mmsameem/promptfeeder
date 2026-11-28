// AI Tools registry with deep-links, web launch URLs, and Fluent 2 styling

export const AI_TOOLS = [
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    provider: 'Microsoft',
    badge: 'Copilot AI',
    accentColor: '#0078D4',
    iconText: 'CP',
    iconBg: 'bg-[#EAF4FC] text-[#0078D4] dark:bg-[#1A344D] dark:text-[#2899F5]',
    webUrl: 'https://copilot.microsoft.com/',
    supportsDirectQuery: true,
    description: 'Direct Copilot, Teams, and enterprise classroom integration.',
    pasteTip: 'Press Ctrl+V in Microsoft Copilot to paste your assembled prompt.',
    getUrl: (prompt) => {
      if (prompt && prompt.length < 1500) {
        return `https://copilot.microsoft.com/?q=${encodeURIComponent(prompt)}`;
      }
      return 'https://copilot.microsoft.com/';
    }
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    badge: 'Popular',
    accentColor: '#10A37F',
    iconText: 'GP',
    iconBg: 'bg-[#E6F4EA] text-[#107C10] dark:bg-[#1C3B2B] dark:text-[#36D399]',
    webUrl: 'https://chatgpt.com/',
    supportsDirectQuery: false,
    description: 'Fast drafting, interactive reasoning, and comprehensive lesson structuring.',
    pasteTip: 'Press Ctrl+V to paste your prepared prompt into ChatGPT.',
    getUrl: (prompt) => {
      return 'https://chatgpt.com/';
    }
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    provider: 'Google',
    badge: 'Large Context',
    accentColor: '#1A73E8',
    iconText: 'GM',
    iconBg: 'bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1C2D4A] dark:text-[#4285F4]',
    webUrl: 'https://gemini.google.com/app',
    supportsDirectQuery: false,
    description: 'Long syllabus extracts, textbook chapters, and Sinhala/Tamil multilingual.',
    pasteTip: 'Press Ctrl+V to paste your prompt into Google Gemini.',
    getUrl: (prompt) => {
      return 'https://gemini.google.com/app';
    }
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    badge: 'Pedagogy & Nuance',
    accentColor: '#D97706',
    iconText: 'CL',
    iconBg: 'bg-[#FEF3C7] text-[#B45309] dark:bg-[#3D2C12] dark:text-[#FBBF24]',
    webUrl: 'https://claude.ai/new',
    supportsDirectQuery: false,
    description: 'Assessment rubric design, nuanced reasoning, and high fidelity outputs.',
    pasteTip: 'Press Ctrl+V in Claude to start.',
    getUrl: (prompt) => {
      return 'https://claude.ai/new';
    }
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    provider: 'Perplexity',
    badge: 'Direct Search',
    accentColor: '#0891B2',
    iconText: 'PX',
    iconBg: 'bg-[#ECFEFF] text-[#0891B2] dark:bg-[#15343B] dark:text-[#22D3EE]',
    webUrl: 'https://www.perplexity.ai/',
    supportsDirectQuery: true,
    description: 'Instant execution with live citations, research evidence, and web search.',
    pasteTip: 'Perplexity opens and immediately searches your filled prompt!',
    getUrl: (prompt) => {
      if (!prompt) return 'https://www.perplexity.ai/';
      if (prompt.length < 1800) {
        return `https://www.perplexity.ai/search?q=${encodeURIComponent(prompt)}`;
      }
      return 'https://www.perplexity.ai/';
    }
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    provider: 'DeepSeek',
    badge: 'Reasoning',
    accentColor: '#4F46E5',
    iconText: 'DS',
    iconBg: 'bg-[#EEF2FF] text-[#4F46E5] dark:bg-[#202347] dark:text-[#818CF8]',
    webUrl: 'https://chat.deepseek.com/',
    supportsDirectQuery: false,
    description: 'Complex math formulas, logic problems, and interactive code simulation.',
    pasteTip: 'Press Ctrl+V into DeepSeek chat.',
    getUrl: (prompt) => {
      return 'https://chat.deepseek.com/';
    }
  },
  {
    id: 'aistudio',
    name: 'Google AI Studio',
    provider: 'Google Developer',
    badge: 'Pro Tier',
    accentColor: '#7C3AED',
    iconText: 'AS',
    iconBg: 'bg-[#F5F3FF] text-[#7C3AED] dark:bg-[#2B1B4D] dark:text-[#A78BFA]',
    webUrl: 'https://aistudio.google.com/prompts/new_chat',
    supportsDirectQuery: false,
    description: 'Raw developer playground for Gemini 2.5 Flash and Gemini Pro models.',
    pasteTip: 'Paste in the User prompt box on AI Studio.',
    getUrl: (prompt) => {
      return 'https://aistudio.google.com/prompts/new_chat';
    }
  },
  {
    id: 'gamma',
    name: 'Gamma App',
    provider: 'Gamma',
    badge: 'Presentations',
    accentColor: '#E11D48',
    iconText: 'GA',
    iconBg: 'bg-[#FFE4E6] text-[#E11D48] dark:bg-[#3D1420] dark:text-[#FB7185]',
    webUrl: 'https://gamma.app/create',
    supportsDirectQuery: false,
    description: 'Transforms your structured lesson prompt into a full presentation deck.',
    pasteTip: 'Click "Paste in text" or "Generate" in Gamma and paste.',
    getUrl: (prompt) => {
      return 'https://gamma.app/create';
    }
  },
  {
    id: 'canva',
    name: 'Canva Magic',
    provider: 'Canva',
    badge: 'Worksheets',
    accentColor: '#059669',
    iconText: 'CV',
    iconBg: 'bg-[#ECFDF5] text-[#059669] dark:bg-[#133529] dark:text-[#34D399]',
    webUrl: 'https://www.canva.com/',
    supportsDirectQuery: false,
    description: 'Generates classroom printables, student worksheets, and infographics.',
    pasteTip: 'Paste into Canva search or design prompt.',
    getUrl: (prompt) => {
      return 'https://www.canva.com/';
    }
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    provider: 'Google',
    badge: 'Audio & Study',
    accentColor: '#1A73E8',
    iconText: 'NL',
    iconBg: 'bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1C2D4A] dark:text-[#4285F4]',
    webUrl: 'https://notebooklm.google.com/',
    supportsDirectQuery: false,
    description: 'Generates conversational Audio Overviews (podcasts), study guides, and FAQs from source text.',
    pasteTip: 'Paste or upload your formatted prompt into a Notebook in NotebookLM.',
    getUrl: (prompt) => {
      return 'https://notebooklm.google.com/';
    }
  },
  {
    id: 'invideo',
    name: 'InVideo AI',
    provider: 'InVideo',
    badge: 'Prompt-to-Video',
    accentColor: '#2563EB',
    iconText: 'IV',
    iconBg: 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#1E293B] dark:text-[#60A5FA]',
    webUrl: 'https://ai.invideo.io/',
    supportsDirectQuery: false,
    description: 'Generates complete narrated educational videos with B-roll footage, subtitles, and music from prompts.',
    pasteTip: 'Paste your prompt into InVideo AI prompt box and click Generate.',
    getUrl: (prompt) => {
      return 'https://ai.invideo.io/';
    }
  },
  {
    id: 'heygen',
    name: 'HeyGen AI',
    provider: 'HeyGen',
    badge: 'Teacher Avatars',
    accentColor: '#9333EA',
    iconText: 'HG',
    iconBg: 'bg-[#FAF5FF] text-[#9333EA] dark:bg-[#3B174D] dark:text-[#C084FC]',
    webUrl: 'https://app.heygen.com/',
    supportsDirectQuery: false,
    description: 'Produces lifelike AI teacher avatar videos delivering lesson scripts with natural gestures and speech.',
    pasteTip: 'Create a video and paste your script into the Avatar speech box in HeyGen.',
    getUrl: (prompt) => {
      return 'https://app.heygen.com/';
    }
  },
  {
    id: 'googlevids',
    name: 'Google Vids',
    provider: 'Google Workspace',
    badge: 'AI Video Storyboard',
    accentColor: '#1A73E8',
    iconText: 'GV',
    iconBg: 'bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1C2D4A] dark:text-[#4285F4]',
    webUrl: 'https://vids.google.com/',
    supportsDirectQuery: false,
    description: 'Google Workspace AI video creator for classrooms: auto-generates storyboards, scripts, B-roll, and audio.',
    pasteTip: 'Paste your prompt into "Help me create a video" in Google Vids.',
    getUrl: (prompt) => {
      return 'https://vids.google.com/';
    }
  }
];

export async function copyToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    }
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
}
