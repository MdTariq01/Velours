import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { BouquetConfig } from '../types/bouquet';
import type { LetterDraft } from '../types/letter';
import { saveAndShareLetter, fetchSharedLetter } from './letterCloudService';

export interface BouquetShareResult {
  bouquetId: string;
  shareToken: string;
  shareUrl: string;
}

export async function saveAndShareBouquet(
  config: BouquetConfig,
  attachedLetter?: LetterDraft
): Promise<BouquetShareResult> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.'
    );
  }

  let letterShareToken: string | null = null;
  let letterId: string | null = null;

  if (attachedLetter && config.hasAttachedLetter) {
    const letterRes = await saveAndShareLetter(attachedLetter);
    letterId = letterRes.cloudId;
    letterShareToken = letterRes.shareToken;
  }

  const bouquetId = crypto.randomUUID();
  const shareToken = crypto.randomUUID().replace(/-/g, '');

  const { error: bouquetErr } = await supabase.from('bouquets').insert({
    id: bouquetId,
    letter_id: letterId,
    letter_share_token: letterShareToken,
    share_token: shareToken,
    name: config.name,
    config,
    is_active: true,
  });

  if (bouquetErr) {
    throw new Error(bouquetErr.message || 'Failed to save bouquet.');
  }

  return {
    bouquetId,
    shareToken,
    shareUrl: `${window.location.origin}/bouquet/${shareToken}`,
  };
}

export async function fetchSharedBouquet(shareToken: string): Promise<{
  config: BouquetConfig;
  letter: LetterDraft | null;
} | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const { data, error } = await supabase
    .from('bouquets')
    .select('config, letter_share_token, is_active')
    .eq('share_token', shareToken)
    .single();

  if (error || !data || !data.is_active) return null;

  let letter: LetterDraft | null = null;
  if (data.letter_share_token) {
    letter = await fetchSharedLetter(data.letter_share_token);
  }

  return {
    config: data.config as BouquetConfig,
    letter,
  };
}
