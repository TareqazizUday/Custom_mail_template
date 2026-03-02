import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Pencil, Search, ArrowUp, ChevronLeft, ChevronRight, Code, ImageIcon, Mountain, ArrowLeft } from 'lucide-react';
import { BRANDED_TEMPLATES } from '@/data/templates';
import AppNav from '@/components/AppNav';
import { useTheme } from '@/contexts/ThemeContext';

type SidebarSection = 'yours' | 'branded' | 'drag-and-drop' | 'code-your-own';

/** 3D tilt card: follows mouse for perspective movement */
function Card3D({
  children,
  className = '',
  entranceIndex = 0,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  entranceIndex?: number;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 12, y: x * 12 });
  }, []);

  const onMouseLeave = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  const delayClass = entranceIndex >= 1 && entranceIndex <= 6 ? `card-entrance card-entrance-${entranceIndex}` : 'card-entrance';

  return (
    <div
      className={`card-3d-wrapper ${delayClass} ${className}`}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      ref={ref}
    >
      <div
        className="card-3d-inner h-full rounded-xl overflow-hidden bg-card border border-border"
        style={
          {
            '--tilt-x': `${tilt.x}deg`,
            '--tilt-y': `${tilt.y}deg`,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}

const steps = [
  { label: 'Setup', done: true },
  { label: 'Design', active: true },
  { label: 'Content', done: false },
  { label: 'Send', done: false },
];

export default function DesignPage() {
  const navigate = useNavigate();
  const { isLuxe } = useTheme();
  const [title, setTitle] = useState('Untitled');
  const [editing, setEditing] = useState(false);
  const [activeSection, setActiveSection] = useState<SidebarSection>('branded');
  const [searchQuery, setSearchQuery] = useState('');

  const handleTemplateClick = (templateId: string) => {
    navigate(`/editor?template=${templateId}`);
  };

  const handleDragAndDrop = () => {
    navigate('/editor');
  };

  const handleCodeYourOwn = () => {
    navigate('/code-editor');
  };

  const sidebarItems: { section: string; items: { key: SidebarSection; label: string; onClick?: () => void }[] }[] = [
    {
      section: 'Templates',
      items: [
        { key: 'yours', label: 'Yours' },
        { key: 'branded', label: 'Branded' },
      ],
    },
    {
      section: 'Start from scratch',
      items: [
        { key: 'drag-and-drop', label: 'Drag and drop', onClick: handleDragAndDrop },
        { key: 'code-your-own', label: 'Code your own', onClick: handleCodeYourOwn },
      ],
    },
  ];

  const renderContent = () => {
    if (activeSection === 'branded') {
      const filtered = BRANDED_TEMPLATES.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((template, index) => (
            <Card3D
              key={template.id}
              entranceIndex={index + 1}
              onClick={() => handleTemplateClick(template.id)}
              className="cursor-pointer text-left"
            >
              <div className="aspect-[3/4] bg-gradient-to-b from-muted/40 to-muted/20 flex flex-col items-center justify-start p-5 relative overflow-hidden">
                <div className="w-full bg-card rounded-lg shadow-sm border border-border/50 overflow-hidden scale-[0.88] transition-transform duration-300">
                  <div className="h-3 bg-muted" />
                  <div className="p-3 space-y-2">
                    <div className="flex justify-center">
                      <div className="w-8 h-3 bg-muted rounded" />
                    </div>
                    {template.id === 'announce' ? (
                      <>
                        <div className="h-16 bg-muted rounded flex items-center justify-center">
                          <Mountain className="w-6 h-6 text-muted-foreground/50" />
                        </div>
                        <div className="space-y-1">
                          <div className="h-2 bg-muted rounded w-3/4 mx-auto" />
                          <div className="h-1.5 bg-muted rounded w-full" />
                          <div className="h-1.5 bg-muted rounded w-5/6" />
                        </div>
                        <div className="flex justify-center">
                          <div className="h-4 w-16 bg-primary rounded" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="h-12 bg-muted rounded flex items-center justify-center">
                          <Mountain className="w-5 h-5 text-muted-foreground/50" />
                        </div>
                        <div className="space-y-1">
                          <div className="h-2 bg-muted rounded w-2/3 mx-auto" />
                          <div className="h-1.5 bg-muted rounded w-full" />
                        </div>
                        <div className="grid grid-cols-3 gap-1">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="space-y-1">
                              <div className="h-6 bg-muted rounded flex items-center justify-center">
                                <Mountain className="w-3 h-3 text-muted-foreground/50" />
                              </div>
                              <div className="h-1 bg-muted rounded" />
                              <div className="h-1 bg-muted rounded w-3/4" />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-center">
                          <div className="h-4 w-16 bg-primary rounded" />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 text-center border-t border-border bg-card">
                <span className="text-sm font-semibold text-foreground">{template.name}</span>
              </div>
            </Card3D>
          ))}
        </div>
      );
    }

    if (activeSection === 'code-your-own') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <Card3D entranceIndex={1} onClick={handleCodeYourOwn} className="cursor-pointer text-left">
            <div className="aspect-[3/4] bg-gradient-to-b from-primary/5 to-muted/30 flex flex-col items-center justify-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Code className="w-7 h-7 text-primary" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-medium text-muted-foreground text-center">Custom HTML</p>
            </div>
            <div className="p-4 text-center border-t border-border bg-card">
              <span className="text-sm font-semibold text-foreground">Code your own</span>
            </div>
          </Card3D>
        </div>
      );
    }

    if (activeSection === 'drag-and-drop') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <Card3D entranceIndex={1} onClick={handleDragAndDrop} className="cursor-pointer text-left">
            <div className="aspect-[3/4] bg-gradient-to-b from-muted/40 to-muted/20 flex flex-col items-center justify-center p-6">
              <div className="w-full max-w-[180px] rounded-xl border-2 border-dashed border-border bg-card/50 p-6 flex flex-col items-center gap-3">
                <div className="h-2 bg-muted rounded w-2/3" />
                <div className="h-2 bg-muted rounded w-full" />
                <div className="h-2 bg-muted rounded w-4/5" />
              </div>
              <p className="text-sm font-medium text-muted-foreground text-center mt-4">Start from blank</p>
            </div>
            <div className="p-4 text-center border-t border-border bg-card">
              <span className="text-sm font-semibold text-foreground">Drag and drop</span>
            </div>
          </Card3D>
        </div>
      );
    }

    // Default empty state for other sections
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <ImageIcon className="w-12 h-12 mb-4 opacity-50" />
        <p className="text-sm">No templates available in this section yet.</p>
      </div>
    );
  };

  const filteredTemplates = activeSection === 'branded' ? BRANDED_TEMPLATES.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())) : [];
  const totalCount = activeSection === 'branded' ? filteredTemplates.length : activeSection === 'drag-and-drop' || activeSection === 'code-your-own' ? 1 : 0;

  return (
    <div {...(isLuxe ? { 'data-theme': 'luxe' } : {})} className="h-screen flex flex-col overflow-hidden bg-background text-foreground">
      <AppNav />
      {/* Header */}
      <header className="h-14 mt-20 bg-card/90 backdrop-blur-sm border-b border-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className={`p-1.5 rounded-md transition-colors text-muted-foreground hover:text-foreground ${isLuxe ? 'hover:bg-white/10' : 'hover:bg-muted'}`} title="Back to home">
            <ArrowLeft className="w-4 h-4" />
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

        <button className={isLuxe ? 'px-5 py-2 text-sm font-semibold bg-gradient-to-r from-amber-400 to-yellow-500 text-black rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-amber-900/20' : 'px-5 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity'}>
          Save & next
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-[220px] shrink-0 bg-card/80 border-r border-border p-5 overflow-y-auto">
          {sidebarItems.map(({ section, items }) => (
            <div key={section} className="mb-5">
              <h3 className="text-sm font-semibold text-foreground mb-2">{section}</h3>
              <div className="space-y-0.5">
                {items.map(item => (
                  <button
                    key={item.key}
                    onClick={() => {
                      setActiveSection(item.key);
                      if (item.onClick) item.onClick();
                    }}
                    className={`w-full text-left px-2 py-1.5 text-sm rounded transition-colors ${
                      activeSection === item.key
                        ? (isLuxe ? 'text-amber-400 font-medium' : 'text-primary font-medium')
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="border-b border-border mt-4" />
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Search & Sort bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-border rounded-lg text-sm bg-card text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 w-64"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Sort by</span>
                <button className="px-3 py-1.5 border border-border rounded-lg text-sm font-medium bg-card text-foreground hover:bg-white/5">Name</button>
                <button className="p-1.5 border border-border rounded-lg bg-card hover:bg-white/5">
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <button className="p-1 hover:text-foreground"><ChevronLeft className="w-4 h-4" /></button>
              <span>{totalCount > 0 ? `1 to ${totalCount} of ${totalCount}` : '0'}</span>
              <button className="p-1 hover:text-foreground"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
}
