# Deploying PromptFeeder AI to Vercel

**MindSoft Tech-Sameem Enterprise AI Prompt Builder & Dispatcher** is fully pre-configured for standard zero-configuration deployment on [Vercel](https://vercel.com).

---

## 🚀 How to Fix and Deploy to Vercel

Your GitHub repository is connected to Vercel at `https://github.com/mmsameem/promptfeeder`.

### Option 1: Push via Terminal (Recommended & Fastest)

Open your terminal or PowerShell in this folder (`c:\Users\Sameem\OneDrive\Desktop\Ai Prompts`) and run these commands:

```bash
git branch -M main
git remote add origin https://github.com/mmsameem/promptfeeder.git
git add .
git commit -m "Deploy MindSoft Tech-Sameem with root Vite configuration"
git push -u origin main --force
```

> **Note on `--force`**: This synchronizes your local repository with GitHub, pushing the new `src/`, `public/`, `vercel.json`, and `package.json` directly to the `main` branch.

As soon as the push completes:
1. Vercel will automatically trigger a new deployment.
2. Vercel runs `npm install` and `npm run build` directly at root.
3. The build will finish in ~10 seconds and your app will be live!

---

### Option 2: Upload via GitHub Web Interface

If you prefer uploading directly through [github.com/mmsameem/promptfeeder](https://github.com/mmsameem/promptfeeder):

1. Go to your repository on GitHub.
2. Ensure the following files and folders from this directory are uploaded to the repository:
   - `src/` (folder and all its subfolders)
   - `public/` (folder)
   - `index.html`
   - `package.json`
   - `package-lock.json`
   - `vite.config.js`
   - `vercel.json`
   - `.gitignore`
3. Commit the changes on GitHub.
4. Go to your [Vercel Dashboard](https://vercel.com/dashboard) and click **Redeploy**.

---

## ⚙️ Vercel Project Settings (Default / Automatic)

In your Vercel Dashboard under **Project Settings > General > Build & Development Settings**:
- **Framework Preset**: `Vite`
- **Root Directory**: `./` (leave blank or set to `./`)
- **Build Command**: `npm run build` (or leave as default)
- **Output Directory**: `dist` (or leave as default)
- **Install Command**: `npm install` (or leave as default)

---

## 🛠️ Local Testing

You can run or test the production build locally at any time:

1. **Development Server**:
   ```bash
   npm run dev
   ```
2. **Production Build & Preview**:
   ```bash
   npm run build
   npm run preview
   ```
3. **One-Click Local Launcher**:
   - Double-click `Start_PromptFeeder.bat` or run `python run_app.py`
