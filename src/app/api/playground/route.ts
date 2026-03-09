import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from '@/lib/rateLimit';
import { checkSafety, redactPII } from '@/lib/safety';
import { callLLM } from '@/lib/llm';

export async function POST(req: NextRequest) {
  // Rate limiting
  const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? '127.0.0.1';
  const { allowed, remaining, resetIn } = rateLimit(ip.split(',')[0].trim());

  if (!allowed) {
    return NextResponse.json(
      { error: `Rate limit exceeded. Please wait ${Math.ceil(resetIn / 1000)}s before trying again.` },
      {
        status: 429,
        headers: {
          'X-RateLimit-Remaining': '0',
          'Retry-After': String(Math.ceil(resetIn / 1000)),
        },
      }
    );
  }

  let body: { prompt?: string; model?: string; temperature?: number; max_tokens?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { prompt, model, temperature = 0.7, max_tokens = 512 } = body;

  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return NextResponse.json({ error: 'prompt is required and must be a non-empty string' }, { status: 400 });
  }

  // Safety check
  const { safe, reason } = checkSafety(prompt);
  if (!safe) {
    return NextResponse.json({ error: reason ?? 'Prompt blocked by safety filter.' }, { status: 422 });
  }

  // Redact PII from logged prompt
  const safePrompt = redactPII(prompt);
  console.log(`[playground] ip=${ip.split(',')[0]} prompt_len=${safePrompt.length}`);

  try {
    const result = await callLLM({
      model,
      temperature: Math.min(Math.max(temperature, 0), 2),
      max_tokens: Math.min(Math.max(max_tokens, 1), 1024),
      messages: [
        {
          role: 'system',
          content:
            'You are a helpful AI assistant on a portfolio website. You help visitors understand ML engineering, LLM systems, and printing backend architecture. Be concise, technical, and friendly.',
        },
        { role: 'user', content: prompt },
      ],
    });

    return NextResponse.json(
      {
        content: result.content,
        model: result.model,
        usage: result.usage,
      },
      {
        headers: {
          'X-RateLimit-Remaining': String(remaining),
        },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[playground] LLM error:', message);
    return NextResponse.json({ error: 'Model request failed. Please try again.' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', endpoint: '/api/playground', method: 'POST' });
}
