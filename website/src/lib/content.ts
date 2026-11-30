// Read-side content. Every section lives in one Firestore doc under `site/`
// (lists are stored as { items: [...] }). Until a doc exists, or when Firebase isn't
// configured or reachable, the built-in defaults in src/data/defaults.ts are shown.
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { getDb } from './firebase';
import { LIST_KEYS, type SiteData, type SiteKey } from './types';
import { defaults } from '../data/defaults';

export async function fetchSite<K extends SiteKey>(key: K): Promise<SiteData[K] | null> {
  const db = getDb();
  if (!db) return null;
  const snap = await getDoc(doc(db, 'site', key));
  if (!snap.exists()) return null;
  const data = snap.data();
  if (LIST_KEYS.includes(key)) return (Array.isArray(data.items) ? data.items : null) as SiteData[K] | null;
  return { ...(defaults[key] as object), ...data } as SiteData[K];
}

const TIMEOUT_MS = 8000;
const withTimeout = <T,>(p: Promise<T>) => Promise.race([
  p, new Promise<never>((_, rej) => setTimeout(() => rej(new Error('firestore timeout')), TIMEOUT_MS)),
]);

const cache = new Map<SiteKey, Promise<unknown>>();

export function useSite<K extends SiteKey>(key: K): SiteData[K] {
  const [data, setData] = useState<SiteData[K]>(defaults[key]);
  useEffect(() => {
    if (!getDb()) return;
    let alive = true;
    if (!cache.has(key)) cache.set(key, withTimeout(fetchSite(key)).catch(() => { cache.delete(key); return null; }));
    (cache.get(key) as Promise<SiteData[K] | null>).then(v => { if (alive && v) setData(v); });
    return () => { alive = false; };
  }, [key]);
  return data;
}
