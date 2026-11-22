// In-App Direct AI execution utility

export async function runDirectAiPrompt({ prompt, apiKey, model = 'gemini-2.0-flash', onChunk }) {
  if (!prompt || !prompt.trim()) {
    throw new Error('Please provide a prompt to run.');
  }

  // If no API key provided, use the built-in Intelligent Demo Simulator
  if (!apiKey || !apiKey.trim()) {
    return runSimulatedResponse(prompt, onChunk);
  }

  // Real Gemini API Call
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey.trim()}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 3000,
      }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`;
    throw new Error(`Gemini API Error: ${message}`);
  }

  const data = await response.json();
  const candidate = data.candidates?.[0];
  const text = candidate?.content?.parts?.map(p => p.text).join('') || 'No response text returned.';
  
  return {
    text,
    model: model,
    finishReason: candidate?.finishReason || 'STOP',
    usage: data.usageMetadata
  };
}

async function runSimulatedResponse(prompt, onChunk) {
  // Simulate network delay and streaming for workshop/demo use when no key is entered
  await new Promise(r => setTimeout(r, 600));

  // Determine what type of prompt it is to generate an appropriate realistic draft
  const lower = prompt.toLowerCase();
  let generated = '';

  if (lower.includes('lesson') || lower.includes('curriculum')) {
    generated = `# Lesson Plan & Instructional Guide

## 1. Lesson Overview
- **Grade & Subject:** Extracted from prompt
- **Estimated Duration:** 40 Minutes
- **Medium of Instruction:** Multilingual Alignment

## 2. Measurable Learning Outcomes
By the end of this lesson, learners will be able to:
1. **Identify and state** the core principles covered in this unit with 85% accuracy.
2. **Apply** the fundamental concepts to solve real-world problems and case studies.
3. **Collaborate** in small groups to articulate explanations and defend their reasoning.

## 3. Lesson Sequence (Timed Table)

| Time | Phase | Teacher Activity | Student Activity | Formative Check |
|---|---|---|---|---|
| **00 - 05m** | **Hook & Diagnostic** | Presents real-life scenario; poses driving question. | Brainstorms initial hypotheses in pairs. | Thumbs up/down quick diagnostic check. |
| **05 - 18m** | **Interactive Exploration**| Facilitates guided inquiry using textbook & manipulatives. | Analyzes examples; fills structured observation log. | Circulates and inspects group worksheets. |
| **18 - 30m** | **Collaborative Practice** | Assigns differentiated tiered tasks (Level A, B, C). | Solves challenge questions in groups; peer reviews. | Targeted scaffolding to struggling teams. |
| **30 - 38m** | **Synthesis & Presentation**| Invites student pairs to share key conclusions on board. | Explains findings using academic vocabulary. | Class evaluates clarity and evidence. |
| **38 - 40m** | **Exit Ticket & Reflection** | Issues 2-question exit ticket. | Writes individual responses before dismissal. | Collected at door for next day planning. |

## 4. Differentiated Support
- **Level A (Scaffolding):** Word bank, sentence stems, step-by-step visual chart.
- **Level B (Core):** Standard task with guiding reflection prompts.
- **Level C (Extension):** Open-ended challenge problem connecting to subsequent grade syllabus.

## 5. Formative Assessment Exit Ticket
1. *In your own words, summarize the main mechanism discussed today.*
2. *Where do you see this applied in everyday life in Sri Lanka?*
`;
  } else if (lower.includes('html') || lower.includes('game') || lower.includes('smart board')) {
    generated = `<!-- Complete Self-Contained Interactive Smart Board Activity -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Interactive Learning Activity</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 20px; text-align: center; }
    .card { max-width: 800px; margin: 20px auto; background: #1e293b; padding: 30px; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
    .btn { background: #3b82f6; color: white; padding: 14px 28px; border-radius: 10px; font-size: 18px; border: none; cursor: pointer; margin: 10px; }
    .btn:hover { background: #2563eb; }
    .score-badge { font-size: 24px; color: #10b981; font-weight: bold; margin-bottom: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Interactive Activity Ready</h1>
    <div class="score-badge">Score: 100 / 100</div>
    <p>This interactive component was generated from your custom parameters. Tap below to launch full screen.</p>
    <button class="btn" onclick="alert('Activity Verified and Working!')">Start Challenge</button>
  </div>
</body>
</html>`;
  } else {
    generated = `# AI Structured Analysis & Deliverable

### Core Response Summary
Based on the provided parameters, here is the generated output:

1. **Strategic Focus:** Customized specifically according to the target audience and objectives.
2. **Key Findings / Framework:**
   - Clearly defined sequential milestones.
   - Comprehensive alignment with required competencies and standards.
   - Actionable guidelines tailored for immediate implementation.

### Recommended Next Steps
- Review with your team or students to adjust timing and examples.
- Test the output against local classroom or project guidelines.
- To execute with live frontier AI models (Gemini 2.5 Flash, GPT-4o, Claude 3.7), click the **ChatGPT**, **Gemini**, or **Claude** buttons above!
`;
  }

  return {
    text: generated,
    model: 'Demo Simulator (Add Gemini API key in settings for live models)',
    finishReason: 'STOP',
    usage: { promptTokens: prompt.length / 4, completionTokens: generated.length / 4 }
  };
}
