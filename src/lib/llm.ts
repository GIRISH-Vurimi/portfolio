export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LLMOptions {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  messages: LLMMessage[];
}

export interface LLMResponse {
  content: string;
  model: string;
  usage: { prompt_tokens: number; completion_tokens: number; total_tokens: number };
}

// Mock responses for when no API key is configured
const MOCK_RESPONSES: Record<string, string> = {
  default: `Hello! This is a **mock response** — the playground is running in demo mode without a live LLM connection.

To enable live AI responses, add your \`OPENAI_API_KEY\` to \`.env.local\`.

Here's what this playground can do when connected:
- Generate code explanations and architecture diagrams
- Summarize technical documents
- Answer questions about ML systems and LLM engineering
- Assist with debugging and system design`,
};

export async function callLLM(options: LLMOptions): Promise<LLMResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  const baseURL = process.env.OPENAI_BASE_URL ?? 'https://api.openai.com/v1';
  const model = options.model ?? process.env.OPENAI_MODEL ?? 'gpt-4o-mini';

  // Return mock if no API key
  if (!apiKey || apiKey === 'sk-...') {
    await new Promise((r) => setTimeout(r, 800)); // Simulate latency
    const lastUserMsg = options.messages.findLast((m) => m.role === 'user')?.content ?? '';
    const mockContent = MOCK_RESPONSES[lastUserMsg] ?? MOCK_RESPONSES.default;
    return {
      content: mockContent,
      model: 'mock-model',
      usage: { prompt_tokens: 50, completion_tokens: 80, total_tokens: 130 },
    };
  }

  const res = await fetch(`${baseURL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: options.messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.max_tokens ?? 512,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`LLM API error ${res.status}: ${err}`);
  }

  const data = await res.json();
  return {
    content: data.choices[0]?.message?.content ?? '',
    model: data.model,
    usage: data.usage,
  };
}
