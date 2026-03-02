import { useState } from 'react';
import { Tag, X, Copy } from 'lucide-react';

const MERGE_TAGS = [
  { tag: '{{FirstName}}', desc: "Contact's first name" },
  { tag: '{{LastName}}', desc: "Contact's last name" },
  { tag: '{{Email}}', desc: "Contact's email" },
  { tag: '{{UnsubscribeURL}}', desc: 'Unsubscribe link' },
  { tag: '{{SenderInfo}}', desc: 'Sender information' },
  { tag: '{{WebVersionURL}}', desc: 'View in browser link' },
];

export default function MergeTagCheatsheet() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="flex items-center gap-1.5 text-sm text-primary hover:underline">
        <Tag className="w-4 h-4" /> Merge tag cheatsheet
      </button>
    );
  }

  return (
    <div className="absolute right-4 top-12 w-72 bg-card border border-border rounded-lg shadow-lg z-20 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground">Merge Tags</h3>
        <button onClick={() => setOpen(false)}><X className="w-4 h-4 text-muted-foreground" /></button>
      </div>
      <div className="space-y-2">
        {MERGE_TAGS.map(({ tag, desc }) => (
          <div key={tag} className="flex items-center justify-between p-2 rounded bg-muted/50 text-xs">
            <div>
              <code className="font-mono text-primary font-medium">{tag}</code>
              <p className="text-muted-foreground mt-0.5">{desc}</p>
            </div>
            <button onClick={() => navigator.clipboard.writeText(tag)} className="p-1 hover:bg-muted rounded">
              <Copy className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
