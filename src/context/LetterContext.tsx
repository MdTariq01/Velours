import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { JSONContent } from '@tiptap/react';
import type { LetterDesign, LetterDraft } from '../types/letter';
import { TEMPLATES } from '../data/templates';

const STORAGE_KEY = 'velours_letter_draft_v1';

const DEFAULT_MESSAGE: JSONContent = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
    },
  ],
};

export function createDefaultDraft(): LetterDraft {
  const defaultTemplate = TEMPLATES[0];
  return {
    id: 'demo-letter-1',
    recipientName: '',
    senderName: '',
    subject: '',
    greeting: '',
    message: DEFAULT_MESSAGE,
    date: '',
    closing: '',
    signature: '',
    personalQuote: '',
    hiddenNote: '',
    templateId: defaultTemplate.id,
    design: { ...defaultTemplate.design },
    updatedAt: new Date().toISOString(),
  };
}

interface LetterContextValue {
  draft: LetterDraft;
  saveStatus: 'saved' | 'saving';
  updateDraft: (partial: Partial<LetterDraft>) => void;
  updateDesign: (partial: Partial<LetterDesign>) => void;
  applyTemplate: (templateId: string) => void;
  resetDraft: () => void;
}

const LetterContext = createContext<LetterContextValue | undefined>(undefined);

export const LetterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [draft, setDraft] = useState<LetterDraft>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LetterDraft;
        if (parsed && parsed.design && parsed.message) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default draft on parse error
    }
    return createDefaultDraft();
  });

  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');

  useEffect(() => {
    setSaveStatus('saving');
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // Ignore storage quota errors
      }
      setSaveStatus('saved');
    }, 300);
    return () => window.clearTimeout(timer);
  }, [draft]);

  const updateDraft = useCallback((partial: Partial<LetterDraft>) => {
    setDraft((prev) => ({
      ...prev,
      ...partial,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateDesign = useCallback((partial: Partial<LetterDesign>) => {
    setDraft((prev) => ({
      ...prev,
      design: {
        ...prev.design,
        ...partial,
      },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const applyTemplate = useCallback((templateId: string) => {
    const found = TEMPLATES.find((t) => t.id === templateId);
    if (!found) return;
    setDraft((prev) => ({
      ...prev,
      templateId: found.id,
      design: { ...found.design },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const resetDraft = useCallback(() => {
    const fresh = createDefaultDraft();
    setDraft(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  return (
    <LetterContext.Provider
      value={{
        draft,
        saveStatus,
        updateDraft,
        updateDesign,
        applyTemplate,
        resetDraft,
      }}
    >
      {children}
    </LetterContext.Provider>
  );
};

export function useLetter(): LetterContextValue {
  const ctx = useContext(LetterContext);
  if (!ctx) {
    throw new Error('useLetter must be used within a LetterProvider');
  }
  return ctx;
}
