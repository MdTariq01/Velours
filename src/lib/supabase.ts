import { createClient } from '@supabase/supabase-js';

function cleanEnv(val: unknown): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim().replace(/^["']|["']$/g, '');
  return trimmed || undefined;
}

function isValidHttpUrl(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const supabaseUrl = cleanEnv(import.meta.env.VITE_SUPABASE_URL);
const supabaseAnonKey = cleanEnv(import.meta.env.VITE_SUPABASE_ANON_KEY);

console.log('[Supabase diagnostic]', {
  urlExists: Boolean(supabaseUrl),
  urlValid: isValidHttpUrl(supabaseUrl),
  keyExists: Boolean(supabaseAnonKey),
  urlStartsWithHttps: supabaseUrl?.startsWith('https://')
});

export const isSupabaseConfigured = Boolean(
  isValidHttpUrl(supabaseUrl) &&
    supabaseAnonKey &&
    !supabaseUrl!.includes('your-project-ref') &&
    !supabaseAnonKey.includes('your_key_here')
);

if (import.meta.env.DEV || !isSupabaseConfigured) {
  console.info('[Velours Supabase]', {
    supabaseUrlExists: Boolean(supabaseUrl),
    supabaseUrlValid: isValidHttpUrl(supabaseUrl),
    supabaseKeyExists: Boolean(supabaseAnonKey),
    environment: import.meta.env.MODE,
  });
}

export const supabase = isSupabaseConfigured
  ? (() => {
      try {
        return createClient(supabaseUrl!, supabaseAnonKey!);
      } catch {
        return null;
      }
    })()
  : null;
