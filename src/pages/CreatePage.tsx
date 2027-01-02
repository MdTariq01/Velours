import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import { Eye, MailOpen, RotateCcw, Check, Loader2, Share2, Copy } from 'lucide-react';
import { useLetter } from '../context/LetterContext';
import { RichTextToolbar } from '../components/editor/RichTextToolbar';
import { CustomizationPanel } from '../components/editor/CustomizationPanel';
import { MediaManager } from '../components/editor/MediaManager';
import { LetterPaper } from '../components/reading/LetterPaper';
import { TEMPLATES } from '../data/templates';
import { saveAndShareLetter } from '../services/letterCloudService';
import { saveAndShareBouquet } from '../services/bouquetCloudService';
import type { BouquetConfig } from '../types/bouquet';

export const CreatePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const fromBouquet = searchParams.get('fromBouquet') === '1';
  const { draft, saveStatus, updateDraft, applyTemplate, resetDraft } = useLetter();
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [confirmReset, setConfirmReset] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    setShareModalOpen(true);
    setSharing(true);
    setShareError(null);
    try {
      if (fromBouquet) {
        const raw = localStorage.getItem('velours_bouquet_draft_v1');
        if (raw) {
          const bouquetConfig = JSON.parse(raw) as BouquetConfig;
          const res = await saveAndShareBouquet(
            { ...bouquetConfig, giftMode: 'full-letter', hasAttachedLetter: true },
            draft
          );
          setShareUrl(res.shareUrl);
          return;
        }
      }
      const res = await saveAndShareLetter(draft);
      setShareUrl(res.shareUrl);
      updateDraft({ cloudId: res.cloudId, shareId: res.shareToken });
    } catch (err) {
      setShareError(err instanceof Error ? err.message : 'Failed to share letter.');
    } finally {
      setSharing(false);
    }
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({
        placeholder: 'Write something unhurried, honest, and worth keeping…',
      }),
    ],
    content: draft.message,
    onUpdate: ({ editor: ed }) => {
      updateDraft({ message: ed.getJSON() });
    },
    editorProps: {
      attributes: {
        class:
          'min-h-[220px] p-4 focus:outline-none text-[15px] leading-relaxed text-[#332923] letter-prose',
      },
    },
  });

  // Sync editor if draft is reset externally
  useEffect(() => {
    if (editor && JSON.stringify(editor.getJSON()) !== JSON.stringify(draft.message)) {
      editor.commands.setContent(draft.message);
    }
  }, [draft.id, draft.updatedAt]);

  return (
    <div className="min-h-screen bg-[#F5EFE5] pb-16 overflow-x-hidden">
      {/* Studio Top Bar */}
      <div className="border-b border-[#E8D9C5] bg-[#FAF7F2]/90 backdrop-blur-xs sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-14 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <h1 className="text-sm font-medium text-[#332923]">Letter Studio</h1>
            <span className="inline-flex items-center gap-1 text-xs text-[#8B8177]" title={saveStatus === 'saving' ? 'Saving…' : 'Saved locally'}>
              {saveStatus === 'saving' ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span className="hidden sm:inline">Saving…</span>
                </>
              ) : (
                <>
                  <Check className="w-3 h-3 text-[#526B59]" />
                  <span className="hidden sm:inline">Saved locally</span>
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Mobile toggle */}
            <div className="lg:hidden inline-flex rounded-full border border-[#E8D9C5] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setMobileView('edit')}
                className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                  mobileView === 'edit' ? 'bg-[#49352F] text-white' : 'text-[#8B8177]'
                }`}
              >
                Write
              </button>
              <button
                type="button"
                onClick={() => setMobileView('preview')}
                className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                  mobileView === 'preview' ? 'bg-[#49352F] text-white' : 'text-[#8B8177]'
                }`}
              >
                Preview
              </button>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-[#8B8177] hover:text-[#332923] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            ) : (
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    resetDraft();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#A64D58] text-white cursor-pointer"
                >
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 text-[#8B8177] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}

            <Link
              to="/preview"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#49352F]/25 text-xs font-medium text-[#332923] hover:bg-white transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              Full Preview
            </Link>
            <Link
              to="/open/demo"
              className="inline-flex items-center gap-1 px-2.5 sm:px-4 py-1.5 rounded-full border border-[#49352F]/25 text-[11px] sm:text-xs font-medium text-[#332923] hover:bg-white transition-colors"
            >
              <MailOpen className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Demo</span>
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full bg-[#A64D58] text-white text-[11px] sm:text-xs font-medium hover:bg-[#923F4A] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 items-start">
          {/* Left: Editor & Customization */}
          <div className={`min-w-0 space-y-6 ${mobileView === 'preview' ? 'hidden lg:block' : ''}`}>
            {/* Quick Template Switcher */}
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-md border border-[#E8D9C5] bg-white/70">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#8B8177]">
                  Active Template
                </div>
                <div className="text-sm font-medium text-[#332923]">
                  {TEMPLATES.find((t) => t.id === draft.templateId)?.name ?? 'Custom'}
                </div>
              </div>
              <select
                value={draft.templateId}
                onChange={(e) => applyTemplate(e.target.value)}
                aria-label="Switch template"
                className="px-3 py-1.5 text-xs rounded border border-[#E8D9C5] bg-white text-[#332923]"
              >
                {TEMPLATES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Letter Fields */}
            <div className="p-4 sm:p-5 rounded-md border border-[#E8D9C5] bg-white/75 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                    To (Recipient)
                  </label>
                  <input
                    type="text"
                    value={draft.recipientName}
                    onChange={(e) => updateDraft({ recipientName: e.target.value })}
                    placeholder="e.g. Clara"
                    className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                    From (Sender)
                  </label>
                  <input
                    type="text"
                    value={draft.senderName}
                    onChange={(e) => updateDraft({ senderName: e.target.value })}
                    placeholder="e.g. Julian"
                    className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                    Subject / Title
                  </label>
                  <input
                    type="text"
                    value={draft.subject}
                    onChange={(e) => updateDraft({ subject: e.target.value })}
                    placeholder="For the quiet moments"
                    className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                    Date (Optional)
                  </label>
                  <input
                    type="text"
                    value={draft.date ?? ''}
                    onChange={(e) => updateDraft({ date: e.target.value })}
                    placeholder="Autumn, 2026"
                    className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  Greeting
                </label>
                <input
                  type="text"
                  value={draft.greeting}
                  onChange={(e) => updateDraft({ greeting: e.target.value })}
                  placeholder="Dearest Clara,"
                  className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                />
              </div>

              {/* Tiptap Rich Text Editor */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  Your Letter
                </label>
                <div className="rounded border border-[#E8D9C5] bg-white overflow-hidden">
                  <RichTextToolbar editor={editor} />
                  <EditorContent editor={editor} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                    Closing
                  </label>
                  <input
                    type="text"
                    value={draft.closing ?? ''}
                    onChange={(e) => updateDraft({ closing: e.target.value })}
                    placeholder="With all my warmth,"
                    className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                    Signature
                  </label>
                  <input
                    type="text"
                    value={draft.signature ?? ''}
                    onChange={(e) => updateDraft({ signature: e.target.value })}
                    placeholder="Julian"
                    className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#8B8177] mb-1">
                  Hidden Postscript (Optional)
                </label>
                <input
                  type="text"
                  value={draft.hiddenNote ?? ''}
                  onChange={(e) => updateDraft({ hiddenNote: e.target.value })}
                  placeholder="A secret note revealed only when clicked…"
                  className="w-full px-3 py-2 text-sm rounded border border-[#E8D9C5] bg-white focus:outline-none focus:border-[#A64D58]"
                />
              </div>
            </div>

            {/* Multimedia & Memories */}
            <MediaManager
              media={draft.media ?? []}
              onChange={(next) => updateDraft({ media: next })}
            />

            {/* Customization Panel */}
            <CustomizationPanel />
          </div>

          {/* Right: Live Preview */}
          <div
            className={`min-w-0 lg:sticky lg:top-36 ${
              mobileView === 'edit' ? 'hidden lg:block' : ''
            }`}
          >
            <div className="mb-3 flex items-center justify-between text-xs text-[#8B8177]">
              <span className="uppercase tracking-widest">Live Stationery Preview</span>
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="inline-flex items-center gap-1 text-xs text-[#A64D58] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Replay text animation
              </button>
            </div>
            <LetterPaper draft={draft} replayKey={replayKey} />
          </div>
        </div>
      </div>

      {/* Save & Share Modal */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Share letter"
        >
          <div className="bg-[#FAF7F2] border border-[#E8D9C5] rounded-md max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2
              className="text-xl font-medium text-[#332923]"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Share Your Letter
            </h2>
            {sharing && (
              <div className="flex items-center gap-2 text-sm text-[#8B8177]">
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving letter and media to cloud…
              </div>
            )}
            {shareError && (
              <div className="p-3 rounded bg-[#FBF0F2] border border-[#A64D58]/30 text-xs text-[#A64D58] leading-relaxed">
                {shareError}
              </div>
            )}
            {shareUrl && (
              <div className="space-y-3">
                <p className="text-xs text-[#49352F]/80">
                  Your letter is saved. Anyone with this private link can open the 3D envelope:
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="flex-1 px-3 py-2 text-xs rounded border border-[#E8D9C5] bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(shareUrl);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#49352F] text-white text-xs cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            )}
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="px-4 py-1.5 rounded-full border border-[#E8D9C5] text-xs text-[#332923] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
