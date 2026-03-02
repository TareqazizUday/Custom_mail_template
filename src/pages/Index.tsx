import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import EditorHeader from '@/components/editor/EditorHeader';
import AppNav from '@/components/AppNav';
import { useTheme } from '@/contexts/ThemeContext';
import ContentPanel from '@/components/editor/ContentPanel';
import RowsPanel from '@/components/editor/RowsPanel';
import GlobalSettingsPanel from '@/components/editor/GlobalSettingsPanel';
import EmailCanvas from '@/components/editor/EmailCanvas';
import MergeTagCheatsheet from '@/components/editor/MergeTagCheatsheet';
import type { EmailRow, GlobalSettings } from '@/types/editor';
import { DEFAULT_GLOBAL_SETTINGS } from '@/types/editor';
import { BRANDED_TEMPLATES } from '@/data/templates';
import { LayoutGrid, Layers, Settings } from 'lucide-react';

type Tab = 'content' | 'rows' | 'settings';

const EditorPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isLuxe } = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [rows, setRows] = useState<EmailRow[]>([]);
  const [globalSettings, setGlobalSettings] = useState<GlobalSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  useEffect(() => {
    const templateId = searchParams.get('template');
    if (templateId) {
      const template = BRANDED_TEMPLATES.find(t => t.id === templateId);
      if (template) {
        setRows(JSON.parse(JSON.stringify(template.rows)));
        setGlobalSettings({ ...template.globalSettings });
      }
    }
  }, [searchParams]);

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: 'content', label: 'Content', icon: LayoutGrid },
    { key: 'rows', label: 'Rows', icon: Layers },
    { key: 'settings', label: 'Global settings', icon: Settings },
  ];

  return (
    <div {...(isLuxe ? { 'data-theme': 'luxe' } : {})} className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <AppNav />
      <div className="pt-20 flex flex-col flex-1 min-h-0">
        <EditorHeader onBack={() => navigate('/')} />
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className="w-[340px] shrink-0 bg-card border-r border-border flex flex-col">
          <div className="flex border-b border-border relative">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`tab-btn flex items-center gap-1.5 flex-1 justify-center ${activeTab === key ? 'tab-btn-active' : ''}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'content' && <ContentPanel />}
            {activeTab === 'rows' && <RowsPanel />}
            {activeTab === 'settings' && <GlobalSettingsPanel settings={globalSettings} onChange={setGlobalSettings} />}
          </div>
          </div>

        {/* Canvas area */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <div className="flex items-center justify-end px-4 py-2 bg-card border-b border-border relative">
            <MergeTagCheatsheet />
          </div>
          <div className="flex-1 min-h-0 overflow-auto">
          <EmailCanvas
            rows={rows}
            setRows={setRows}
            globalSettings={globalSettings}
            selectedBlockId={selectedBlockId}
            onSelectBlock={setSelectedBlockId}
          />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default EditorPage;
