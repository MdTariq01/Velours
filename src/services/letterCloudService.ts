import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { LetterDraft, LetterMediaItem } from '../types/letter';

export interface ShareResult {
  cloudId: string;
  shareToken: string;
  shareUrl: string;
}

function getBucketForMedia(type: LetterMediaItem['type']): string {
  switch (type) {
    case 'image':
      return 'letter-images';
    case 'video':
      return 'letter-videos';
    case 'voice':
      return 'letter-voice';
    case 'audio':
    default:
      return 'letter-audio';
  }
}

export async function saveAndShareLetter(draft: LetterDraft): Promise<ShareResult> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env to enable cloud saving and sharing.'
    );
  }

  // 1. Insert letter record with client-generated UUID (avoids SELECT RLS before share row exists)
  const cloudId = crypto.randomUUID();
  const { error: letterErr } = await supabase.from('letters').insert({
    id: cloudId,
    recipient_name: draft.recipientName,
    sender_name: draft.senderName,
    subject: draft.subject,
    greeting: draft.greeting,
    message: draft.message,
    date_label: draft.date,
    closing: draft.closing,
    signature: draft.signature,
    personal_quote: draft.personalQuote,
    hidden_note: draft.hiddenNote,
    template_id: draft.templateId,
    design: draft.design,
  });

  if (letterErr) {
    throw new Error(letterErr.message || 'Failed to save letter to cloud.');
  }

  // 2. Upload any local blob media to Supabase Storage
  if (draft.media && draft.media.length > 0) {
    for (const item of draft.media) {
      let storagePath = item.storagePath || '';
      if (item.url.startsWith('blob:')) {
        let blob: Blob;
        try {
          const res = await fetch(item.url);
          blob = await res.blob();
        } catch {
          throw new Error(
            `Local media "${item.filename}" expired after a page reload. Please remove and re-attach it before sharing.`
          );
        }
        const bucket = getBucketForMedia(item.type);
        storagePath = `${cloudId}/${item.id}-${item.filename}`;
        const { error: uploadErr } = await supabase.storage
          .from(bucket)
          .upload(storagePath, blob, { contentType: item.mimeType, upsert: true });

        if (uploadErr) {
          throw new Error(`Media upload failed (${item.filename}): ${uploadErr.message}`);
        }
      }

      await supabase.from('letter_media').insert({
        letter_id: cloudId,
        storage_path: storagePath,
        media_type: item.type,
        mime_type: item.mimeType,
        filename: item.filename,
        file_size: item.fileSize,
        duration_sec: item.durationSec,
        caption: item.caption,
        title: item.title,
        artist: item.artist,
        presentation_style: item.presentationStyle,
        display_order: item.displayOrder,
      });
    }
  }

  // 3. Create unguessable share token
  const shareToken = crypto.randomUUID().replace(/-/g, '');
  const { error: shareErr } = await supabase.from('letter_shares').insert({
    letter_id: cloudId,
    share_token: shareToken,
    is_active: true,
  });

  if (shareErr) {
    throw new Error(`Failed to create share link: ${shareErr.message}`);
  }

  return {
    cloudId,
    shareToken,
    shareUrl: `${window.location.origin}/open/${shareToken}`,
  };
}

export async function fetchSharedLetter(shareToken: string): Promise<LetterDraft | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const { data: shareRow, error: shareErr } = await supabase
    .from('letter_shares')
    .select('letter_id, is_active, expires_at')
    .eq('share_token', shareToken)
    .single();

  if (shareErr || !shareRow || !shareRow.is_active) return null;
  if (shareRow.expires_at && new Date(shareRow.expires_at) < new Date()) return null;

  const { data: letterRow, error: letterErr } = await supabase
    .from('letters')
    .select('*')
    .eq('id', shareRow.letter_id)
    .single();

  if (letterErr || !letterRow) return null;

  const { data: mediaRows } = await supabase
    .from('letter_media')
    .select('*')
    .eq('letter_id', letterRow.id)
    .order('display_order', { ascending: true });

  const client = supabase;
  const media: LetterMediaItem[] = (mediaRows || []).map((m) => {
    const bucket = getBucketForMedia(m.media_type);
    const { data: pub } = client.storage.from(bucket).getPublicUrl(m.storage_path);
    return {
      id: m.id,
      type: m.media_type,
      url: pub.publicUrl,
      storagePath: m.storage_path,
      filename: m.filename,
      mimeType: m.mime_type,
      fileSize: m.file_size,
      durationSec: m.duration_sec,
      caption: m.caption,
      title: m.title,
      artist: m.artist,
      presentationStyle: m.presentation_style,
      displayOrder: m.display_order,
    };
  });

  return {
    id: letterRow.id,
    cloudId: letterRow.id,
    shareId: shareToken,
    recipientName: letterRow.recipient_name,
    senderName: letterRow.sender_name,
    subject: letterRow.subject,
    greeting: letterRow.greeting,
    message: letterRow.message,
    date: letterRow.date_label,
    closing: letterRow.closing,
    signature: letterRow.signature,
    personalQuote: letterRow.personal_quote,
    hiddenNote: letterRow.hidden_note,
    templateId: letterRow.template_id,
    design: letterRow.design,
    media,
    updatedAt: letterRow.updated_at,
  };
}
