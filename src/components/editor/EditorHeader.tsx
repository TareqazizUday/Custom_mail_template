import { Check, Pencil, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const steps = [
  { label: 'Setup', done: true },
  { label: 'Design', done: true },
  { label: 'Content', active: true },
  { label: 'Send', done: false },
];

interface Props {
  onBack?: () => void;
}

export default function EditorHeader({ onBack }: Props) {
  const [title, setTitle] = useState('Untitled');
  const [editing, setEditing] = useState(false);

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-2">
        {onBack && (
          <button onClick={onBack} className="p-1.5 rounded-md hover:bg-muted transition-colors mr-1">
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            className="text-lg font-bold bg-transparent border-b-2 border-primary outline-none px-1"
          />
        ) : (
          <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 group">
            <h1 className="text-lg font-bold text-foreground">{title}</h1>
            <Pencil className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        )}
      </div>

      <nav className="flex items-center gap-1">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center">
            <div className="flex items-center gap-1.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold
                ${step.done ? 'bg-stepper-complete text-primary-foreground' : ''}
                ${step.active ? 'bg-stepper-active text-primary-foreground ring-2 ring-stepper-active/30' : ''}
                ${!step.done && !step.active ? 'bg-muted text-muted-foreground' : ''}
              `}>
                {step.done ? <Check className="w-3 h-3" /> : ''}
              </div>
              <span className={`text-sm font-medium ${step.active ? 'text-foreground' : 'text-muted-foreground'}`}>{step.label}</span>
            </div>
            {i < steps.length - 1 && <div className="w-8 h-px bg-border mx-2" />}
          </div>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <button className="px-4 py-2 text-sm font-medium border border-border rounded-md hover:bg-muted transition-colors">
          Preview & test
        </button>
        <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity">
          Save & next
        </button>
      </div>
    </header>
  );
}
