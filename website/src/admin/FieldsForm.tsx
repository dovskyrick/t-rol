import { useState } from 'react';
import type { Field } from './fields';
import { errMsg, removeImage, uploadImage } from './services';

type Obj = Record<string, unknown>;

export default function FieldsForm({ fields, value, onChange }: { fields: Field[]; value: Obj; onChange: (v: Obj) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const set = (k: string, v: unknown) => onChange({ ...value, [k]: v });

  async function upload(file?: File) {
    if (!file) return;
    setBusy(true); setErr(null);
    try {
      const old = value.imagePath as string | undefined;
      const up = await uploadImage(file);
      onChange({ ...value, ...up });
      await removeImage(old);
    } catch (e) { setErr(errMsg(e, 'Upload')); }
    setBusy(false);
  }

  return (
    <div className="fields">
      {fields.map(f => {
        const v = value[f.key];
        switch (f.kind) {
          case 'textarea':
            return <label key={f.key}>{f.label}<textarea rows={5} value={(v as string) ?? ''} onChange={e => set(f.key, e.target.value)} />{f.hint && <small>{f.hint}</small>}</label>;
          case 'lines':
            return (
              <label key={f.key}>{f.label}
                <textarea rows={4} value={((v as string[]) ?? []).join('\n')}
                  onChange={e => set(f.key, e.target.value.split('\n'))}
                  onBlur={e => set(f.key, e.target.value.split('\n').map(s => s.trim()).filter(Boolean))} />
                {f.hint && <small>{f.hint}</small>}
              </label>
            );
          case 'check':
            return <label key={f.key} className="check"><input type="checkbox" checked={Boolean(v)} onChange={e => set(f.key, e.target.checked)} />{f.label}</label>;
          case 'select':
            return (
              <label key={f.key}>{f.label}
                <select value={(v as string) ?? ''} onChange={e => set(f.key, e.target.value)}>
                  {f.options!.map(o => <option key={o} value={o}>{o || '(none)'}</option>)}
                </select>
              </label>
            );
          case 'image':
            return (
              <div key={f.key} className="image-field">
                <span className="label">{f.label}</span>
                {v ? <img src={v as string} alt="" /> : <div className="img-empty">No image: the site shows the arm drawing.</div>}
                <div className="row">
                  <label className="file-btn">{busy ? 'Uploading…' : 'Upload'}<input type="file" accept="image/*" hidden disabled={busy} onChange={e => upload(e.target.files?.[0])} /></label>
                  {Boolean(v) && <button type="button" className="ghost" onClick={async () => { await removeImage(value.imagePath as string); onChange({ ...value, imageUrl: undefined, imagePath: undefined }); }}>Remove</button>}
                </div>
                {err && <p className="error">{err}</p>}
              </div>
            );
          default:
            return <label key={f.key}>{f.label}<input value={(v as string) ?? ''} onChange={e => set(f.key, e.target.value)} />{f.hint && <small>{f.hint}</small>}</label>;
        }
      })}
    </div>
  );
}
