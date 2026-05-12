"use client";

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { FullFormValues } from "./schemas";
import type { GeneratedInvitation, StoredInvitation } from "./types";

const STORAGE_KEY = "wedding_invitation_draft";
const RESULT_KEY = "wedding_invitation_result";

interface InvitationStore {
  formData: Partial<FullFormValues>;
  setFormData: (data: Partial<FullFormValues>) => void;
  generated: GeneratedInvitation | null;
  setGenerated: (data: GeneratedInvitation) => void;
  clearAll: () => void;
  saveToStorage: (stored: StoredInvitation) => void;
  loadFromStorage: () => StoredInvitation | null;
}

const InvitationContext = createContext<InvitationStore | null>(null);

export function InvitationProvider({ children }: { children: ReactNode }) {
  const [formData, setFormDataState] = useState<Partial<FullFormValues>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [generated, setGeneratedState] = useState<GeneratedInvitation | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(RESULT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const setFormData = useCallback((data: Partial<FullFormValues>) => {
    setFormDataState(data);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  }, []);

  const setGenerated = useCallback((data: GeneratedInvitation) => {
    setGeneratedState(data);
    try { localStorage.setItem(RESULT_KEY, JSON.stringify(data)); } catch {}
  }, []);

  const clearAll = useCallback(() => {
    setFormDataState({});
    setGeneratedState(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(RESULT_KEY);
    } catch {}
  }, []);

  const saveToStorage = useCallback((stored: StoredInvitation) => {
    try { localStorage.setItem(`invitation_${stored.id}`, JSON.stringify(stored)); } catch {}
  }, []);

  const loadFromStorage = useCallback((): StoredInvitation | null => {
    try {
      const fd = localStorage.getItem(STORAGE_KEY);
      const gen = localStorage.getItem(RESULT_KEY);
      if (!fd || !gen) return null;
      return {
        id: "current",
        formData: JSON.parse(fd),
        generated: JSON.parse(gen),
        createdAt: new Date().toISOString(),
      };
    } catch {
      return null;
    }
  }, []);

  return React.createElement(
    InvitationContext.Provider,
    { value: { formData, setFormData, generated, setGenerated, clearAll, saveToStorage, loadFromStorage } },
    children
  );
}

export function useInvitationStore() {
  const ctx = useContext(InvitationContext);
  if (!ctx) throw new Error("useInvitationStore must be used within InvitationProvider");
  return ctx;
}

export function getStoredInvitation(id: string): StoredInvitation | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`invitation_${id}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
