import type { GlobalSettings } from '@/types/editor';
import { ImageIcon } from 'lucide-react';

interface Props {
  settings: GlobalSettings;
  onChange: (settings: GlobalSettings) => void;
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-3">
      <label className="settings-field-label">{label}</label>
      <div className="color-input-wrapper">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-6 h-6 rounded border-0 cursor-pointer" />
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="text-sm bg-transparent outline-none flex-1 text-foreground" />
      </div>
    </div>
  );
}

function ImageField({ label }: { label: string }) {
  return (
    <div className="mb-3">
      <label className="settings-field-label">{label}</label>
      <button className="flex items-center gap-2 px-3 py-2 text-sm border border-border rounded-md hover:bg-muted transition-colors">
        <ImageIcon className="w-4 h-4" /> Add image
      </button>
    </div>
  );
}

export default function GlobalSettingsPanel({ settings, onChange }: Props) {
  const update = (patch: Partial<GlobalSettings>) => onChange({ ...settings, ...patch });

  return (
    <div className="p-4 text-sm">
      {/* Brand */}
      <div className="settings-section">
        <h3 className="settings-label">Brand Styles</h3>
        <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-muted/50">
          <div className="w-12 h-12 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">Logo</div>
          <div>
            <button className="px-3 py-1.5 text-xs font-medium border border-border rounded-md hover:bg-muted transition-colors">Edit brand settings</button>
            <p className="text-xs text-primary mt-1 cursor-pointer hover:underline">Reset design to your brand settings</p>
          </div>
        </div>
      </div>

      {/* Whole Email */}
      <div className="settings-section">
        <h3 className="settings-label">Whole Email</h3>
        <ColorField label="Background colour" value={settings.backgroundColor} onChange={(v) => update({ backgroundColor: v })} />
        <ImageField label="Background image" />
        <ColorField label="Default link colour" value={settings.linkColor} onChange={(v) => update({ linkColor: v })} />
        
        <div className="mb-3">
          <label className="settings-field-label">Default link styling</label>
          <button
            onClick={() => update({ linkUnderline: !settings.linkUnderline })}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${settings.linkUnderline ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
          >
            U̲
          </button>
          <span className="text-xs text-muted-foreground ml-2">{settings.linkUnderline ? 'underline' : 'none'}</span>
        </div>

        <div className="mb-3">
          <label className="settings-field-label">Content width</label>
          <div className="flex items-center gap-2">
            <input
              type="range" min={200} max={900} value={settings.contentWidth}
              onChange={(e) => update({ contentWidth: Number(e.target.value) })}
              className="flex-1 accent-primary"
            />
            <div className="flex items-center border border-border rounded-md px-2 py-1">
              <input type="number" min={200} max={900} value={settings.contentWidth}
                onChange={(e) => update({ contentWidth: Number(e.target.value) })}
                className="w-12 text-sm bg-transparent outline-none text-foreground" />
              <span className="text-xs text-muted-foreground ml-1">px</span>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <label className="settings-field-label">Content position</label>
          <div className="flex border border-border rounded-md overflow-hidden">
            {(['left', 'center', 'right'] as const).map((pos) => (
              <button
                key={pos}
                onClick={() => update({ contentPosition: pos })}
                className={`flex-1 py-2 text-xs font-medium capitalize transition-colors ${settings.contentPosition === pos ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:bg-muted'}`}
              >
                {pos === 'center' ? 'centre' : pos}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="settings-section">
        <h3 className="settings-label">Header</h3>
        <ColorField label="Background colour" value={settings.headerBgColor} onChange={(v) => update({ headerBgColor: v })} />
        <ImageField label="Background image" />
      </div>

      {/* Body */}
      <div className="settings-section">
        <h3 className="settings-label">Body</h3>
        <ColorField label="Background colour" value={settings.bodyBgColor} onChange={(v) => update({ bodyBgColor: v })} />
        <ImageField label="Background image" />
        <div className="mb-3">
          <label className="settings-field-label">Default font</label>
          <select
            value={settings.defaultFont}
            onChange={(e) => update({ defaultFont: e.target.value })}
            className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card text-foreground outline-none"
          >
            {['Arial', 'Georgia', 'Verdana', 'Times New Roman', 'Courier New', 'Trebuchet MS'].map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
        <ColorField label="Font colour" value={settings.defaultFontColor} onChange={(v) => update({ defaultFontColor: v })} />
        <div className="mb-3">
          <label className="settings-field-label">Font size</label>
          <div className="flex items-center border border-border rounded-md px-2 py-1 w-24">
            <input type="number" min={10} max={48} value={settings.defaultFontSize}
              onChange={(e) => update({ defaultFontSize: Number(e.target.value) })}
              className="w-12 text-sm bg-transparent outline-none text-foreground" />
            <span className="text-xs text-muted-foreground ml-1">px</span>
          </div>
        </div>
        <div className="mb-3">
          <label className="settings-field-label">Font styling</label>
          <div className="flex gap-2">
            <button onClick={() => update({ fontBold: !settings.fontBold })}
              className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${settings.fontBold ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>B</button>
            <button onClick={() => update({ fontItalic: !settings.fontItalic })}
              className={`px-3 py-1.5 rounded-md text-sm italic transition-colors ${settings.fontItalic ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>I</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="settings-section">
        <h3 className="settings-label">Footer</h3>
        <ColorField label="Background colour" value={settings.footerBgColor} onChange={(v) => update({ footerBgColor: v })} />
        <ImageField label="Background image" />
      </div>
    </div>
  );
}
