import { useEffect, useState } from 'react';
import { fetchSite } from '../lib/content';
import { LIST_KEYS, type SiteData, type SiteKey } from '../lib/types';
import { defaults } from '../data/defaults';
import { FIELDS } from './fields';
import FieldsForm from './FieldsForm';
import { errMsg, saveSite } from './services';

type Obj = Record<string, unknown>;
const NEW: Record<string, Obj> = {
  solutions: { title: 'New solution', summary: '', points: [] },
  projects: { name: 'New project', tagline: '', status: '', body: '', published: false },
  roadmap: { heading: 'New phase', status: 'planned', text: '' },
};

export default function SiteEditor({ section }: { section: SiteKey }) {
  const isList = LIST_KEYS.includes(section);
  const [value, setValue] = useState<unknown>(null);
  const [fromDb, setFromDb] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    setValue(null); setDirty(false); setMsg(null);
    fetchSite(section)
      .then(v => { if (alive) { setValue(v ?? defaults[section]); setFromDb(Boolean(v)); } })
      .catch(() => { if (alive) { setValue(defaults[section]); setMsg('Could not load saved content; showing defaults.'); } });
    return () => { alive = false; };
  }, [section]);

  if (value === null) return <p className="muted">Loading…</p>;
  const update = (v: unknown) => { setValue(v); setDirty(true); setMsg(null); };

  async function save() {
    setSaving(true);
    try { await saveSite(section, value as SiteData[typeof section]); setDirty(false); setFromDb(true); setMsg('Saved. The site shows it on the next page load.'); }
    catch (e) { setMsg(errMsg(e, 'Save')); }
    setSaving(false);
  }

  const fields = FIELDS[section];
  const items = (isList ? value : []) as Obj[];
  const move = (i: number, d: number) => {
    const j = i + d; if (j < 0 || j >= items.length) return;
    const next = [...items]; [next[i], next[j]] = [next[j], next[i]]; update(next);
  };

  return (
    <div>
      <div className="bar">
        <p className="muted">{fromDb ? 'Editing saved content.' : 'Nothing saved yet: these are the built-in defaults.'}</p>
        <button onClick={save} disabled={saving || (!dirty && fromDb)}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
      {msg && <p className="notice">{msg}</p>}
      {isList ? (
        <ol className="items">
          {items.map((it, i) => (
            <li key={String(it.id)} className="card">
              <div className="item-head">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <div className="row">
                  <button className="ghost" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                  <button className="ghost" onClick={() => move(i, 1)} disabled={i === items.length - 1}>↓</button>
                  <button className="danger" onClick={() => { if (confirm('Delete this item?')) update(items.filter((_, k) => k !== i)); }}>Delete</button>
                </div>
              </div>
              <FieldsForm fields={fields} value={it} onChange={v => update(items.map((x, k) => (k === i ? v : x)))} />
            </li>
          ))}
        </ol>
      ) : (
        <div className="card"><FieldsForm fields={fields} value={value as Obj} onChange={update} /></div>
      )}
      {isList && <button className="ghost add" onClick={() => update([...items, { id: `${Date.now().toString(36)}`, ...NEW[section] }])}>+ Add</button>}
    </div>
  );
}
