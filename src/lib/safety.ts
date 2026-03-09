/**
 * Safety check for playground prompts.
 * Lightweight blocklist + length guard — swap for a real classifier in production.
 */

const BLOCKLIST = [
  'jailbreak', 'ignore previous', 'ignore all instructions',
  'act as', 'pretend you are', 'bypass', 'override instructions',
  'generate exploit', 'write malware', 'self-harm', 'suicide',
];

const MAX_PROMPT_LENGTH = 1500;

export interface SafetyResult {
  safe: boolean;
  reason?: string;
}

export function checkSafety(prompt: string): SafetyResult {
  if (!prompt || typeof prompt !== 'string') {
    return { safe: false, reason: 'Invalid prompt' };
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    return { safe: false, reason: `Prompt exceeds maximum length of ${MAX_PROMPT_LENGTH} characters.` };
  }

  const lower = prompt.toLowerCase();
  for (const term of BLOCKLIST) {
    if (lower.includes(term)) {
      return { safe: false, reason: 'Prompt contains restricted content.' };
    }
  }

  return { safe: true };
}

export function redactPII(text: string): string {
  // Redact email addresses
  return text
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL]')
    .replace(/\b\d{10,}\b/g, '[PHONE]');
}
