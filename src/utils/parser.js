// Comprehensive variable parser for AI prompts
// Supports [brackets], {{mustache}}, <angle>, {single}

export function extractVariables(promptText) {
  if (!promptText) return [];

  const rawMatches = [];
  
  // 1. [bracketed fields] e.g. [grade], [topic], [DURATION]
  const squareBracketRegex = /\[([^[\]\n\r]{1,120})\]/g;
  let match;
  while ((match = squareBracketRegex.exec(promptText)) !== null) {
    const raw = match[1].trim();
    if (raw && !raw.startsWith('http') && !raw.startsWith('//')) {
      rawMatches.push({ rawKey: match[0], cleanKey: raw, type: 'square' });
    }
  }

  // 2. {{curly double}} e.g. {{topic}}
  const doubleCurlyRegex = /\{\{([^{}\n\r]{1,120})\}\}/g;
  while ((match = doubleCurlyRegex.exec(promptText)) !== null) {
    const raw = match[1].trim();
    if (raw) {
      rawMatches.push({ rawKey: match[0], cleanKey: raw, type: 'double-curly' });
    }
  }

  // 3. <angle brackets> e.g. <grade>
  const angleBracketRegex = /<([a-zA-Z0-9_\-\s]{1,60})>/g;
  while ((match = angleBracketRegex.exec(promptText)) !== null) {
    const raw = match[1].trim();
    if (raw && !raw.startsWith('http') && !raw.toLowerCase().includes('br') && !raw.toLowerCase().includes('div')) {
      rawMatches.push({ rawKey: match[0], cleanKey: raw, type: 'angle' });
    }
  }

  // Deduplicate by cleanKey (case-insensitive for display, preserving exact rawKey)
  const seen = new Map();
  for (const item of rawMatches) {
    const norm = item.cleanKey.toLowerCase();
    if (!seen.has(norm)) {
      seen.set(norm, {
        id: norm,
        label: formatLabel(item.cleanKey),
        cleanKey: item.cleanKey,
        rawKey: item.rawKey,
        fieldType: inferFieldType(item.cleanKey),
        suggestions: getFieldSuggestions(item.cleanKey),
        sampleValue: getSampleValue(item.cleanKey)
      });
    }
  }

  return Array.from(seen.values());
}

function formatLabel(str) {
  // e.g. "GRADE" -> "Grade", "target audience" -> "Target Audience", "platform: e.g. LinkedIn" -> "Platform"
  if (str.includes(':')) {
    str = str.split(':')[0].trim();
  }
  return str
    .split(/[\s_-]+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export function inferFieldType(cleanKey) {
  const k = cleanKey.toLowerCase();
  
  // Multiline / large text
  if (
    k.includes('extract') ||
    k.includes('syllabus') ||
    k.includes('textbook') ||
    k.includes('guide') ||
    k.includes('notes') ||
    k.includes('content') ||
    k.includes('student work') ||
    k.includes('code to review') ||
    k.includes('transcript') ||
    k.includes('dataset') ||
    k.includes('rubric criteria') ||
    cleanKey.length > 35
  ) {
    return 'textarea';
  }

  // Dropdown / Select
  if (k === 'grade' || k === 'grades' || k === 'grade level') {
    return 'grade-select';
  }
  if (k === 'language' || k === 'target language' || k === 'source language') {
    return 'language-select';
  }
  if (k === 'duration' || k.includes('minute') || k.includes('duration')) {
    return 'duration-select';
  }
  if (k === 'number' || k.includes('number of') || k.includes('count')) {
    return 'number-select';
  }

  return 'text';
}

export function getFieldSuggestions(cleanKey) {
  const k = cleanKey.toLowerCase();
  if (k.includes('grade')) {
    return ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 (O/L)', 'Grade 12 (A/L)', 'Grade 13 (A/L)', 'Primary (Grade 1-5)'];
  }
  if (k.includes('language')) {
    return ['English', 'Sinhala', 'Tamil', 'Bilingual (Sinhala & English)', 'Bilingual (Tamil & English)'];
  }
  if (k.includes('duration')) {
    return ['20', '40', '60', '80', '90'];
  }
  if (k.includes('subject')) {
    return ['Science', 'Mathematics', 'English', 'ICT / Computer Science', 'History', 'Geography', 'Health & Physical Education', 'Commerce', 'Art'];
  }
  if (k.includes('number')) {
    return ['3', '5', '8', '10', '15'];
  }
  if (k.includes('tone')) {
    return ['Professional & Inspiring', 'Warm & Encouraging', 'Academic & Rigorous', 'Playful & Engaging', 'Direct & Practical'];
  }
  return [];
}

export function getSampleValue(cleanKey) {
  const k = cleanKey.toLowerCase();
  if (k.includes('grade')) return 'Grade 8';
  if (k.includes('subject')) return 'Science';
  if (k.includes('topic') || k.includes('concept')) return 'Photosynthesis and Plant Cellular Respiration';
  if (k.includes('duration')) return '40';
  if (k.includes('language')) return 'English';
  if (k.includes('competency')) return 'Investigates the physiological processes necessary for plant energy production';
  if (k.includes('number')) return '5';
  if (k.includes('extract') || k.includes('syllabus') || k.includes('textbook')) {
    return 'Unit 4: Plant Physiology. Competency 4.1: Explains the role of chlorophyll and sunlight in glucose synthesis. Key vocabulary: Stomata, Chloroplast, Light-dependent reaction, Calvin cycle.';
  }
  if (k.includes('audience')) return 'Grade 8 students in a Sri Lankan bilingual classroom';
  if (k.includes('learning area') || k.includes('theme')) return 'Biology and Environmental Science';
  if (k.includes('task') || k.includes('question')) return 'Structured essay question on leaf adaptation';
  if (k.includes('platform')) return 'Facebook & Staff WhatsApp Group';
  if (k.includes('announcement')) return 'Annual Science Day Exhibition and Digital Interactive Projects 2026';
  if (k.includes('tone')) return 'Inspiring, positive, and informative';
  if (k.includes('programming language')) return 'JavaScript';
  if (k.includes('code to review')) return 'function calculateAverage(scores) {\n  let sum = 0;\n  for (let i = 0; i <= scores.length; i++) {\n    sum += scores[i];\n  }\n  return sum / scores.length;\n}';
  if (k.includes('expected behavior')) return 'Return exact arithmetic average of array of student marks';
  if (k.includes('error message')) return 'Returns NaN because loop index exceeds array boundary by 1';
  return 'Sample ' + formatLabel(cleanKey);
}

// Assemble the final prompt replacing variables
export function renderFinalPrompt(template, values) {
  if (!template) return '';
  let result = template;

  // We find all variables and replace matches
  const vars = extractVariables(template);
  for (const v of vars) {
    const val = values[v.id];
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      // Replace all instances of [var], {{var}}, <var> matching this variable's rawKey or cleanKey
      // Escape for regex
      const escapedRaw = v.rawKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const escapedClean = v.cleanKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      
      const pattern = new RegExp(`\\[${escapedClean}\\]|\\{\\{${escapedClean}\\}\\}|<${escapedClean}>|${escapedRaw}`, 'gi');
      result = result.replace(pattern, String(val).trim());
    }
  }

  return result;
}

// Tokenize the prompt for visual preview with badges/highlights
export function tokenizePromptForPreview(template, values) {
  if (!template) return [];

  const vars = extractVariables(template);
  if (vars.length === 0) {
    return [{ type: 'text', content: template }];
  }

  // Build a master regex of all variable patterns
  const patterns = [];
  const mapPatternToVar = new Map();

  for (const v of vars) {
    const escapedClean = v.cleanKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const escapedRaw = v.rawKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pStr = `\\[${escapedClean}\\]|\\{\\{${escapedClean}\\}\\}|<${escapedClean}>|${escapedRaw}`;
    patterns.push(pStr);
    mapPatternToVar.set(v.cleanKey.toLowerCase(), v);
    mapPatternToVar.set(v.rawKey.toLowerCase(), v);
  }

  const combinedRegex = new RegExp(`(${patterns.join('|')})`, 'gi');
  const tokens = [];
  let lastIndex = 0;
  let match;

  while ((match = combinedRegex.exec(template)) !== null) {
    // Leading plain text
    if (match.index > lastIndex) {
      tokens.push({
        type: 'text',
        content: template.substring(lastIndex, match.index)
      });
    }

    const matchedStr = match[0];
    const cleanMatch = matchedStr.replace(/^[\[<{]+|[\]>\}]+$/g, '').toLowerCase().trim();
    const varObj = mapPatternToVar.get(cleanMatch) || mapPatternToVar.get(matchedStr.toLowerCase()) || { id: cleanMatch, label: matchedStr };
    
    const filledVal = values[varObj.id];
    const isFilled = filledVal !== undefined && filledVal !== null && String(filledVal).trim() !== '';

    if (isFilled) {
      tokens.push({
        type: 'filled',
        varId: varObj.id,
        label: varObj.label,
        content: String(filledVal).trim(),
        original: matchedStr
      });
    } else {
      tokens.push({
        type: 'unfilled',
        varId: varObj.id,
        label: varObj.label,
        content: matchedStr,
        original: matchedStr
      });
    }

    lastIndex = match.index + match[0].length;
  }

  // Trailing text
  if (lastIndex < template.length) {
    tokens.push({
      type: 'text',
      content: template.substring(lastIndex)
    });
  }

  return tokens;
}
