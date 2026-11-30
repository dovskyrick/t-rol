// Write-side Firebase access for the back-office only (keeps auth/storage out of the public bundle).
import {
  getAuth, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, type User,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';
import { getApp, getDb } from '../lib/firebase';
import { LIST_KEYS, type SiteData, type SiteKey } from '../lib/types';

const auth = () => getAuth(getApp()!);
const storage = () => getStorage(getApp()!);

export const watchUser = (cb: (u: User | null) => void) => onAuthStateChanged(auth(), cb);
export const login = (email: string, password: string) => signInWithEmailAndPassword(auth(), email, password);
export const resetPassword = (email: string) => sendPasswordResetEmail(auth(), email);
export const logout = () => signOut(auth());

// JSON round-trip drops `undefined`, which Firestore rejects.
const clean = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

export function saveSite<K extends SiteKey>(key: K, value: SiteData[K]) {
  const data = LIST_KEYS.includes(key) ? { items: clean(value) } : clean(value as object);
  return setDoc(doc(getDb()!, 'site', key), data);
}

// Resizes to a max side length as JPEG before upload (re-encoding also strips EXIF/GPS).
async function compress(file: File, maxSide: number, quality: number): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('compress failed'))), 'image/jpeg', quality));
}

export async function uploadImage(file: File) {
  const path = `site/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const r = ref(storage(), path);
  await uploadBytes(r, await compress(file, 2000, 0.87), { contentType: 'image/jpeg' });
  return { imageUrl: await getDownloadURL(r), imagePath: path };
}

export async function removeImage(path?: string) {
  if (!path) return;
  try { await deleteObject(ref(storage(), path)); } catch (e) { console.warn('image delete skipped', e); }
}

export function errMsg(e: unknown, what: string) {
  const code = (e as { code?: string })?.code ?? '';
  if (code.includes('permission-denied') || code.includes('unauthorized'))
    return `${what} failed: this account can't edit yet. Add its UID (${auth().currentUser?.uid ?? '?'}) to website/firestore.rules and website/storage.rules, then publish the rules.`;
  return `${what} failed. Check your connection and try again.`;
}
