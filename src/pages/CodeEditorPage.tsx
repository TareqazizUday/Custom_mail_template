import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Pencil, ArrowLeft } from 'lucide-react';
import AppNav from '@/components/AppNav';
import { useTheme } from '@/contexts/ThemeContext';

const steps = [
  { label: 'Setup', done: true },
  { label: 'Design', done: true },
  { label: 'Content', active: true },
  { label: 'Send', done: false },
];

export default function CodeEditorPage() {
  const navigate = useNavigate();
  const { isLuxe } = useTheme();
  const [title, setTitle] = useState('Untitled');
  const [editing, setEditing] = useState(false);
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email Template</title>
  <style>
    body { margin: 0; padding: 0; font-family: Arial, sans-serif; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    h1 { color: #333; }
    p { color: #666; line-height: 1.6; }
    .btn { display: inline-block; padding: 12px 24px; background: #5B2C8E; color: #fff; text-decoration: none; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Your Email Title</h1>
    <p>Write your email content here...</p>
    <a href="#" class="btn">Call to Action</a>
  </div>
</body>
</html>`);

  return (
    <div {...(isLuxe ? { 'data-theme': 'luxe' } : {})} className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <AppNav />
      {/* Header */}
      <header className="h-14 mt-20 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className={`p-1.5 rounded-md transition-colors ${isLuxe ? 'hover:bg-white/10' : 'hover:bg-muted'}`}>
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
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
          <button className={`px-4 py-2 text-sm font-medium border border-border rounded-lg transition-colors ${isLuxe ? 'hover:bg-white/10' : 'hover:bg-muted'}`}>
            Preview
          </button>
          <button className={isLuxe ? 'px-5 py-2 text-sm font-semibold bg-gradient-to-r from-amber-400 to-yellow-500 text-black rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-amber-900/20' : 'px-5 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity'}>
            Save & next
          </button>
        </div>
      </header>

      {/* Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Code Editor */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 bg-card border-b border-border">
            <span className="text-sm font-medium text-foreground">HTML Code</span>
            <span className="text-xs text-muted-foreground">Write your custom HTML email template</span>
          </div>
          <textarea
            value={htmlCode}
            onChange={(e) => setHtmlCode(e.target.value)}
            className="flex-1 p-4 font-mono text-sm bg-[hsl(220,14%,10%)] text-[hsl(0,0%,85%)] outline-none resize-none leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className="w-1/2 flex flex-col border-l border-border">
          <div className="flex items-center px-4 py-2 bg-card border-b border-border">
            <span className="text-sm font-medium text-foreground">Preview</span>
          </div>
          <div className="flex-1 overflow-auto bg-background p-4">
            <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
              <iframe
                srcDoc={htmlCode}
                className="w-full h-full min-h-[500px] border-0"
                title="Email Preview"
                sandbox="allow-same-origin"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
