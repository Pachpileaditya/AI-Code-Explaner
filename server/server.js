import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json({ limit: '1mb' }));

// --- Data store (JSON file) ---
const DATA_FILE = path.join(__dirname, 'history.json');

function loadHistory() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch (e) {
    console.error('Failed to load history:', e.message);
  }
  return [];
}

function saveHistory(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// --- AI Provider Config ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

const SYSTEM_PROMPT = `You are an expert code analyst. Analyze the provided code and return ONLY a valid JSON object with NO markdown formatting, NO code fences, NO additional text.

The JSON must follow this EXACT schema:
{
  "summary": "A beginner-friendly explanation of what the code does in 2-4 paragraphs. Be accurate and clear.",
  "functions": [
    {
      "name": "function_name",
      "purpose": "What this function does and why it exists"
    }
  ],
  "logic": "A step-by-step explanation of the code's logic flow, written for beginners.",
  "complexity": {
    "time": "Time complexity in Big O notation with brief explanation",
    "space": "Space complexity in Big O notation with brief explanation"
  },
  "optimizedCode": "An improved version of the code with better practices, or the same code if already optimal",
  "warnings": ["List of potential issues, edge cases, bugs, or security concerns"]
}

Rules:
1. Return ONLY the JSON object. No other text.
2. Be accurate. Never fabricate functionality that isn't in the code.
3. If uncertain about any aspect, explicitly state the uncertainty.
4. The summary must be beginner-friendly and 2-4 paragraphs.
5. Identify ALL functions/methods in the code.
6. Explain the logic flow step by step.
7. Provide realistic Big O complexity analysis.
8. The optimized code must be in the SAME language as the input.
9. List real edge cases and potential issues as warnings.
10. If the code is empty or nonsensical, set summary to "Unable to confidently explain this code." and provide empty arrays/objects for other fields.`;

// --- AI Providers ---

async function callGemini(userPrompt) {
  if (!GEMINI_API_KEY) throw new Error('GEMINI_API_KEY not set');

  const models = ['gemini-2.5-flash', 'gemini-2.0-flash-lite', 'gemini-2.0-flash'];

  for (const model of models) {
    try {
      console.log(`  Trying Gemini model: ${model}`);
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;

      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: SYSTEM_PROMPT + '\n\n' + userPrompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 4000 },
        }),
      });

      if (resp.status === 429) {
        const errBody = await resp.text();
        console.warn(`  Gemini ${model} rate limited: ${resp.status}`);
        throw new Error(`RATE_LIMITED: ${errBody}`);
      }

      if (!resp.ok) {
        const errBody = await resp.text();
        console.warn(`  Gemini ${model} error ${resp.status}: ${errBody.substring(0, 200)}`);
        throw new Error(`Gemini ${model} error: ${resp.status}`);
      }

      const data = await resp.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Empty Gemini response');

      console.log(`  ✅ Gemini ${model} succeeded`);
      return text;
    } catch (err) {
      if (model === models[models.length - 1]) throw err;
      // Try next model
    }
  }
}

async function callGroq(userPrompt) {
  if (!GROQ_API_KEY) throw new Error('GROQ_API_KEY not set');

  console.log('  Trying Groq llama-3.3-70b-versatile');
  const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.3,
      max_tokens: 4000,
    }),
  });

  if (!resp.ok) {
    const errBody = await resp.text();
    throw new Error(`Groq error ${resp.status}: ${errBody.substring(0, 200)}`);
  }

  const data = await resp.json();
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty Groq response');

  console.log('  ✅ Groq succeeded');
  return text;
}

async function callAI(userPrompt) {
  const providers = [];

  if (GEMINI_API_KEY) providers.push({ name: 'Gemini', fn: () => callGemini(userPrompt) });
  if (GROQ_API_KEY) providers.push({ name: 'Groq', fn: () => callGroq(userPrompt) });

  if (providers.length === 0) {
    throw new Error(
      'No AI provider configured! Set at least one:\n' +
      '  - GEMINI_API_KEY (free at https://aistudio.google.com/apikey)\n' +
      '  - GROQ_API_KEY (free at https://console.groq.com/keys)'
    );
  }

  let lastError;
  for (const provider of providers) {
    try {
      console.log(`Calling ${provider.name}...`);
      return await provider.fn();
    } catch (err) {
      console.warn(`${provider.name} failed: ${err.message.substring(0, 150)}`);
      lastError = err;
    }
  }

  throw lastError;
}

// --- Code parser ---
function parseCode(code, language) {
  const metadata = { functions: [], classes: [], imports: [], loops: [], variables: [] };

  if (language === 'python') {
    for (const m of code.matchAll(/^\s*def\s+(\w+)\s*\(/gm)) metadata.functions.push(m[1]);
    for (const m of code.matchAll(/^\s*class\s+(\w+)/gm)) metadata.classes.push(m[1]);
    for (const m of code.matchAll(/^\s*(?:from\s+(\S+)\s+import|import\s+(\S+))/gm)) {
      const imp = m[1] || m[2];
      if (imp && !metadata.imports.includes(imp)) metadata.imports.push(imp);
    }
    for (const m of code.matchAll(/^\s*(for|while)\s+/gm)) metadata.loops.push(m[1]);
    for (const m of code.matchAll(/^([a-zA-Z_]\w*)\s*=/gm)) {
      if (!metadata.variables.includes(m[1]) && m[1] !== 'def' && m[1] !== 'class') {
        metadata.variables.push(m[1]);
      }
    }
  } else if (language === 'javascript') {
    for (const m of code.matchAll(/\bfunction\s+(\w+)\s*\(/gm)) metadata.functions.push(m[1]);
    for (const m of code.matchAll(/(?:const|let|var)\s+(\w+)\s*=\s*(?:\([^)]*\)\s*=>|function)/gm)) {
      if (!metadata.functions.includes(m[1])) metadata.functions.push(m[1]);
    }
    for (const m of code.matchAll(/\bclass\s+(\w+)/gm)) metadata.classes.push(m[1]);
    for (const m of code.matchAll(/\bimport\s+.*?from\s+['"]([^'"]+)['"]/gm)) {
      if (!metadata.imports.includes(m[1])) metadata.imports.push(m[1]);
    }
    for (const m of code.matchAll(/require\(['"]([^'"]+)['"]\)/gm)) {
      if (!metadata.imports.includes(m[1])) metadata.imports.push(m[1]);
    }
    for (const m of code.matchAll(/\b(for|while|do)\s*[({]/gm)) metadata.loops.push(m[1]);
    for (const m of code.matchAll(/\b(?:const|let|var)\s+(\w+)/gm)) {
      if (!metadata.variables.includes(m[1]) && !metadata.functions.includes(m[1])) {
        metadata.variables.push(m[1]);
      }
    }
  }

  return metadata;
}

function buildUserPrompt(code, language, metadata) {
  let prompt = `Language: ${language}\n\n`;
  const parts = [];
  if (metadata.functions.length) parts.push(`Functions: ${metadata.functions.join(', ')}`);
  if (metadata.classes.length) parts.push(`Classes: ${metadata.classes.join(', ')}`);
  if (metadata.imports.length) parts.push(`Imports: ${metadata.imports.join(', ')}`);
  if (metadata.loops.length) parts.push(`Loops: ${metadata.loops.join(', ')}`);
  if (metadata.variables.length) parts.push(`Variables: ${metadata.variables.join(', ')}`);
  if (parts.length > 0) prompt += `Pre-parsed code structure:\n${parts.join('\n')}\n\n`;
  prompt += `Code to analyze:\n\`\`\`${language}\n${code}\n\`\`\``;
  return prompt;
}

function parseAiResponse(content) {
  let cleaned = content.trim();
  if (cleaned.startsWith('```json')) cleaned = cleaned.substring(7);
  else if (cleaned.startsWith('```')) cleaned = cleaned.substring(3);
  if (cleaned.endsWith('```')) cleaned = cleaned.substring(0, cleaned.length - 3);
  cleaned = cleaned.trim();

  try {
    const parsed = JSON.parse(cleaned);
    return {
      summary: parsed.summary || 'Unable to confidently explain this code.',
      functions: Array.isArray(parsed.functions) ? parsed.functions : [],
      logic: parsed.logic || '',
      complexity: parsed.complexity || { time: 'Unknown', space: 'Unknown' },
      optimizedCode: parsed.optimizedCode || '',
      warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
    };
  } catch (e) {
    console.error('Failed to parse AI response:', e.message);
    console.error('Raw response:', content.substring(0, 500));
    return {
      summary: 'Unable to confidently explain this code.',
      functions: [],
      logic: '',
      complexity: { time: 'Unknown', space: 'Unknown' },
      optimizedCode: '',
      warnings: ['The AI service was unable to parse the response. Please try again.'],
    };
  }
}

// --- Routes ---

app.post('/api/explain', async (req, res) => {
  try {
    const { language, code } = req.body;
    if (!language || !code) {
      return res.status(400).json({ message: 'Language and code are required' });
    }
    if (!['python', 'javascript'].includes(language)) {
      return res.status(400).json({ message: "Language must be 'python' or 'javascript'" });
    }
    if (code.length > 100000) {
      return res.status(400).json({ message: 'Code must not exceed 100000 characters' });
    }
    const lineCount = code.split('\n').length;
    if (lineCount > 5000) {
      return res.status(400).json({ message: `Code exceeds maximum line count of 5000 (actual: ${lineCount})` });
    }

    console.log(`\nProcessing explain request: language=${language}, codeLength=${code.length}`);
    const metadata = parseCode(code, language);
    const userPrompt = buildUserPrompt(code, language, metadata);

    const responseText = await callAI(userPrompt);
    const explanation = parseAiResponse(responseText);

    const id = uuidv4();
    const entry = {
      id,
      language,
      code,
      codePreview: code.length > 40 ? code.substring(0, 40) : code,
      ...explanation,
      createdAt: new Date().toISOString(),
    };

    const history = loadHistory();
    history.unshift(entry);
    saveHistory(history);

    console.log(`Saved code snippet with id=${id}`);
    res.json({ id, ...explanation });
  } catch (err) {
    console.error('Explain error:', err.message);
    if (err.message.includes('No AI provider configured')) {
      return res.status(502).json({ message: err.message });
    }
    if (err.message?.includes('429') || err.message?.includes('quota') || err.message?.includes('RATE_LIMITED')) {
      return res.status(429).json({ message: 'AI service rate limit exceeded. Please wait a moment and try again.' });
    }
    res.status(500).json({ message: err.message || 'An unexpected error occurred' });
  }
});

app.get('/api/history', (req, res) => {
  const history = loadHistory();
  res.json(history);
});

app.delete('/api/history/:id', (req, res) => {
  const { id } = req.params;
  const history = loadHistory();
  const index = history.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Code snippet not found with id: ${id}` });
  }
  history.splice(index, 1);
  saveHistory(history);
  console.log(`Deleted code snippet with id=${id}`);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`\n🚀 AI Code Explainer server running on http://localhost:${PORT}`);
  console.log('');
  if (GEMINI_API_KEY) console.log('✅ Gemini API key configured');
  else console.log('⚪ Gemini not configured (set GEMINI_API_KEY)');
  if (GROQ_API_KEY) console.log('✅ Groq API key configured');
  else console.log('⚪ Groq not configured (set GROQ_API_KEY)');

  if (!GEMINI_API_KEY && !GROQ_API_KEY) {
    console.warn('\n⚠️  No AI provider configured! Set at least one:');
    console.warn('   GEMINI_API_KEY - free at https://aistudio.google.com/apikey');
    console.warn('   GROQ_API_KEY   - free at https://console.groq.com/keys\n');
  }
  console.log('');
});
