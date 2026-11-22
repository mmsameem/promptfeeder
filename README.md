# PromptFeeder AI - Dynamic Prompt Builder & AI Tool Relayer

**PromptFeeder** is a fast, responsive web application designed to help educators, developers, and professionals streamline their AI workflows:
1. **Paste any prompt** or select from a pre-loaded library of **71 model prompts** (from M. M. Sameem's *AI Prompt Bank for Teachers*).
2. **Feed only the required data** (the app automatically extracts variables like `[grade]`, `[subject]`, `[topic]`, `[duration]`, `[language]`, `[syllabus extract]`, and dynamically generates the input form).
3. **One-Click Launch into Relevant AI Tools** (automatically copies your pre-filled prompt to your clipboard with haptic/confetti feedback and launches **ChatGPT**, **Google Gemini**, **Claude**, **Perplexity**, **DeepSeek**, **Microsoft Copilot**, **Gamma**, or **Canva**).
4. **Direct In-App Execution**: Optional direct AI runner to generate answers right inside the web app using Gemini API or a built-in instant simulator.

---

## 🚀 How to Run the Web App

### Option 1: Deploy to Vercel (Cloud Production)
See [DEPLOY_VERCEL.md](file:///c:/Users/Sameem/OneDrive/Desktop/Ai%20Prompts/DEPLOY_VERCEL.md) for full instructions.
- Push this repo to GitHub & connect to [Vercel](https://vercel.com).
- Or run `npx vercel` in this folder.
- Both root-level and subfolder deployments are pre-configured.

### Option 2: 1-Click Windows Launcher (Local)
Simply double-click:
```bat
Start_PromptFeeder.bat
```
This automatically starts the server and opens `http://localhost:5173` in your default browser.

### Option 3: Python Runner
From this folder, run:
```bash
python run_app.py
```

### Option 4: Development Mode (Vite + React)
```bash
npm install
npm run dev
```

---

## 🌟 Key Features

### 1. Dynamic Variable Extraction & Smart Inputs
- **Universal Variable Support**: Recognizes placeholders in square brackets `[grade]`, curly braces `{{topic}}`, and angle brackets `<duration>`.
- **Intelligent Field Types**:
  - **Grade selectors**: Dropdown for Grade 1 through 13 + Primary, Secondary, and Collegiate levels.
  - **Language selectors**: Sinhala, Tamil, English, and Bilingual combinations.
  - **Duration selectors**: 20m, 40m, 60m, 80m lesson timers.
  - **Auto-expanding textareas**: For long syllabus extracts, textbook pages, teacher notes, or student sample work.
  - **File text import**: Direct upload of `.txt` or markdown files into textarea variables.
- **"Fill Sample Data" Button**: Populates realistic values across all fields with one click for rapid testing.

### 2. Pre-Loaded Prompt Bank (71 Model Prompts)
Categorized collection from the *AI Prompt Bank for Teachers*:
- **Lesson & Unit Planning** (Curriculum alignment, competency breakdowns, term plans)
- **Content & Explanations** (Concept analogies, local Sri Lankan context examples, glossaries)
- **Assessments, Rubrics & Diagnostic** (MCQ test banks, structured exam papers, rubrics)
- **Inclusion & Multilingual Support** (Scaffolding, ESL/bilingual support, low-resource classrooms)
- **Active Learning & Engagement** (Inquiry-based, project-based learning, Smart Board activities)
- **Interactive Games & HTML Builders** (Complete offline HTML games, drag-and-drop, quiz games, math manipulatives)
- **Coding, Social Media & Executive Summaries** (Debugging, announcements, executive briefings)

### 3. One-Click AI Tool Relayer
- **ChatGPT**: Auto-copies prompt and opens `https://chatgpt.com/`.
- **Google Gemini**: Auto-copies prompt and opens `https://gemini.google.com/app`.
- **Claude**: Auto-copies prompt and opens `https://claude.ai/new`.
- **Perplexity AI**: Direct URL deep-link query execution (`https://www.perplexity.ai/search?q=...`).
- **Microsoft Copilot**: Auto-copies and deep links.
- **DeepSeek**: Auto-copies prompt and opens `https://chat.deepseek.com/`.
- **Gamma App**: AI presentation builder.
- **Canva Magic Studio**: Lesson posters and worksheets.

### 4. Direct In-App AI Runner
- Test prompts directly inside the web application without leaving the browser tab.
- Formatted markdown output with code blocks, tables, and copy/export options.
- Supports free Gemini API keys from Google AI Studio.

### 5. Local Storage & Privacy
- All saved custom templates, API keys, and history logs are kept **100% locally in your browser**.
- Export and import custom template libraries as JSON.
