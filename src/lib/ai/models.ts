import { createOpenAI } from '@ai-sdk/openai';

function isValidKey(val?: string): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  if (trimmed === 'sk-proj-...' || trimmed.includes('your-') || trimmed.includes('placeholder')) {
    return false;
  }
  return true;
}

const directApiKey = isValidKey(process.env.OPENAI_API_KEY)
  ? process.env.OPENAI_API_KEY.trim()
  : undefined;

const gatewayApiKey = isValidKey(process.env.AI_GATEWAY_API_KEY)
  ? process.env.AI_GATEWAY_API_KEY.trim()
  : undefined;

export const hasConfiguredAiKey = Boolean(directApiKey || gatewayApiKey);

const apiKey =
  directApiKey ||
  gatewayApiKey ||
  'sk-mock-key-for-local-development-mode';

// Support free OpenAI-compatible endpoints (Groq, Gemini, OpenRouter, Ollama)
// and default Vercel AI Gateway keys (vck_...) to Vercel AI Gateway instead of api.openai.com
const baseURL =
  process.env.OPENAI_BASE_URL?.trim() ||
  process.env.AI_GATEWAY_URL?.trim() ||
  (!directApiKey && gatewayApiKey ? 'https://ai-gateway.vercel.sh/v1' : undefined);

export const openai = createOpenAI({
  apiKey,
  baseURL,
});

const defaultPrimaryModel =
  process.env.OPENAI_MODEL?.trim() ||
  (!directApiKey && gatewayApiKey ? 'openai/gpt-4o' : 'gpt-4o');

const defaultClassifierModel =
  process.env.OPENAI_CLASSIFIER_MODEL?.trim() ||
  defaultPrimaryModel;

// Use universal Chat Completions (.chat) when routing through custom/free OpenAI-compatible providers
export const clinicalModel = baseURL
  ? openai.chat(defaultPrimaryModel)
  : openai(defaultPrimaryModel);

export const classifierModel = baseURL
  ? openai.chat(defaultClassifierModel)
  : openai(defaultClassifierModel);
