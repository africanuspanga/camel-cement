"use client";

import { useSyncExternalStore } from "react";

/**
 * Lightweight "remember me" for repeat buyers who are not signed in.
 *
 * Most of Camel Cement's repeat trade is the same person ordering from the
 * same phone every few days, so persisting their contact and delivery details
 * locally removes the retyping without requiring an account. Signed-in
 * customers get the same prefill from their saved profile instead, which
 * takes priority over this.
 */

const STORAGE_KEY = "camel-buyer-details";

export interface RememberedDetails {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  fulfilment: "" | "delivery" | "collection";
  region: string;
  district: string;
  siteAddress: string;
}

export const EMPTY_DETAILS: RememberedDetails = {
  fullName: "",
  company: "",
  phone: "",
  email: "",
  fulfilment: "",
  region: "",
  district: "",
  siteAddress: "",
};

function asString(value: unknown): string {
  return typeof value === "string" ? value.slice(0, 300) : "";
}

/** Reads saved details, or null when nothing usable is stored. */
export function readRememberedDetails(): RememberedDetails | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;

    const record = parsed as Record<string, unknown>;
    const fulfilment = asString(record.fulfilment);
    const details: RememberedDetails = {
      fullName: asString(record.fullName),
      company: asString(record.company),
      phone: asString(record.phone),
      email: asString(record.email),
      fulfilment:
        fulfilment === "delivery" || fulfilment === "collection"
          ? fulfilment
          : "",
      region: asString(record.region),
      district: asString(record.district),
      siteAddress: asString(record.siteAddress),
    };

    // Only useful if we actually have someone to prefill.
    if (!details.fullName && !details.phone) return null;
    return details;
  } catch {
    return null;
  }
}

export function saveRememberedDetails(details: RememberedDetails): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(details));
  } catch {
    // Storage blocked or full — prefill is a convenience, never required.
  }
  cached = details;
  loaded = true;
  emit();
}

export function clearRememberedDetails(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to do.
  }
  cached = null;
  loaded = true;
  emit();
}

/* ── React binding ──────────────────────────────────────────────
 * Mirrors the cart store: a module-level snapshot read through
 * useSyncExternalStore, so the server always renders "nothing remembered"
 * and there is no hydration mismatch.
 */

let cached: RememberedDetails | null = null;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): RememberedDetails | null {
  if (!loaded) {
    cached = readRememberedDetails();
    loaded = true;
  }
  return cached;
}

function getServerSnapshot(): RememberedDetails | null {
  return null;
}

/** Details this device remembered from the last order, or null. */
export function useRememberedDetails(): RememberedDetails | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
