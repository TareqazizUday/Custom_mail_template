import { useState, useCallback } from 'react';
import { Trash2, Copy, GripVertical, MoveUp, MoveDown, LayoutTemplate } from 'lucide-react';
import type { EmailRow, EmailBlock, BlockType, RowLayout, GlobalSettings } from '@/types/editor';
import { LAYOUT_COLUMNS, getDefaultContent, generateId } from '@/types/editor';

interface Props {
  rows: EmailRow[];
  setRows: React.Dispatch<React.SetStateAction<EmailRow[]>>;
  globalSettings: GlobalSettings;
  selectedBlockId: string | null;
  onSelectBlock: (id: string | null) => void;
}

function BlockRenderer({ block, globalSettings }: { block: EmailBlock; globalSettings: GlobalSettings }) {
  const fontStyle = {
    fontFamily: globalSettings.defaultFont,
    color: globalSettings.defaultFontColor,
    fontSize: globalSettings.defaultFontSize,
    fontWeight: globalSettings.fontBold ? 'bold' : 'normal' as const,
    fontStyle: globalSettings.fontItalic ? 'italic' : 'normal' as const,
  };

  switch (block.type) {
    case 'title':
      return <h2 style={{ ...fontStyle, fontSize: 28, fontWeight: 'bold' }} className="leading-tight">{block.content.text}</h2>;
    case 'text':
      return <p style={fontStyle}>{block.content.html?.replace(/<[^>]*>/g, '') || 'Enter text here...'}</p>;
    case 'logo':
      return <div style={{ textAlign: block.content.align }} className="py-2">
        {block.content.src ? <img src={block.content.src} alt={block.content.alt} style={{ width: block.content.width }} /> : <div className="inline-flex items-center justify-center w-24 h-16 bg-muted rounded text-xs text-muted-foreground">Logo</div>}
      </div>;
    case 'image':
      return <div style={{ textAlign: block.content.align }} className="py-2">
        {block.content.src ? <img src={block.content.src} alt={block.content.alt} className="max-w-full rounded" /> : <div className="flex items-center justify-center h-32 bg-muted rounded text-muted-foreground text-sm">Click to add image</div>}
      </div>;
    case 'video':
      return <div className="flex items-center justify-center h-40 bg-muted rounded text-muted-foreground text-sm">▶ Video placeholder</div>;
    case 'button':
      return <div style={{ textAlign: block.content.align }} className="py-2">
        <a href="#" style={{ backgroundColor: block.content.bgColor, color: block.content.textColor, padding: block.content.padding, borderRadius: block.content.borderRadius, display: 'inline-block', textDecoration: 'none', fontFamily: globalSettings.defaultFont, fontSize: 14, fontWeight: 600 }}>
          {block.content.text}
        </a>
      </div>;
    case 'social':
      return <div style={{ textAlign: block.content.align }} className="flex gap-3 py-2 justify-center">
        {['facebook', 'twitter', 'linkedin', 'instagram'].map(p => (
          <div key={p} className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">{p[0].toUpperCase()}</div>
        ))}
      </div>;
    case 'divider':
      return <hr style={{ borderColor: block.content.color, borderWidth: block.content.thickness, borderStyle: block.content.style, width: block.content.width }} className="my-2" />;
    case 'code':
      return <div className="p-2 bg-muted rounded text-xs font-mono text-muted-foreground">{block.content.html}</div>;
    default:
      return null;
  }
}

export default function EmailCanvas({ rows, setRows, globalSettings, selectedBlockId, onSelectBlock }: Props) {
  const [dragOverRowIdx, setDragOverRowIdx] = useState<number | null>(null);
  const [dragOverColIdx, setDragOverColIdx] = useState<number | null>(null);
  const [dragOverCanvas, setDragOverCanvas] = useState(false);

  const handleCanvasDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOverCanvas(false);
    const layout = e.dataTransfer.getData('application/row-layout') as RowLayout;
    if (layout) {
      const colCount = LAYOUT_COLUMNS[layout].length;
      const newRow: EmailRow = {
        id: generateId(),
        layout,
        columns: Array.from({ length: colCount }, () => []),
        settings: { padding: 16 },
      };
      setRows(prev => [...prev, newRow]);
      return;
    }
    const blockType = e.dataTransfer.getData('application/block-type') as BlockType;
    if (blockType && rows.length === 0) {
      const newRow: EmailRow = {
        id: generateId(),
        layout: '1-col',
        columns: [[{ id: generateId(), type: blockType, content: getDefaultContent(blockType) }]],
        settings: { padding: 16 },
      };
      setRows(prev => [...prev, newRow]);
    }
  }, [rows.length, setRows]);

  const handleColumnDrop = useCallback((e: React.DragEvent, rowIdx: number, colIdx: number) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverRowIdx(null);
    setDragOverColIdx(null);
    const blockType = e.dataTransfer.getData('application/block-type') as BlockType;
    if (!blockType) return;
    const newBlock: EmailBlock = { id: generateId(), type: blockType, content: getDefaultContent(blockType) };
    setRows(prev => {
      const updated = [...prev];
      const row = { ...updated[rowIdx] };
      const cols = row.columns.map(c => [...c]);
      cols[colIdx] = [...cols[colIdx], newBlock];
      row.columns = cols;
      updated[rowIdx] = row;
      return updated;
    });
  }, [setRows]);

  const deleteRow = (rowIdx: number) => setRows(prev => prev.filter((_, i) => i !== rowIdx));
  const duplicateRow = (rowIdx: number) => setRows(prev => {
    const dup = JSON.parse(JSON.stringify(prev[rowIdx]));
    dup.id = generateId();
    return [...prev.slice(0, rowIdx + 1), dup, ...prev.slice(rowIdx + 1)];
  });
  const moveRow = (rowIdx: number, dir: -1 | 1) => setRows(prev => {
    const newIdx = rowIdx + dir;
    if (newIdx < 0 || newIdx >= prev.length) return prev;
    const updated = [...prev];
    [updated[rowIdx], updated[newIdx]] = [updated[newIdx], updated[rowIdx]];
    return updated;
  });
  const deleteBlock = (rowIdx: number, colIdx: number, blockIdx: number) => {
    setRows(prev => {
      const updated = [...prev];
      const row = { ...updated[rowIdx] };
      const cols = row.columns.map(c => [...c]);
      cols[colIdx] = cols[colIdx].filter((_, i) => i !== blockIdx);
      row.columns = cols;
      updated[rowIdx] = row;
      return updated;
    });
    onSelectBlock(null);
  };

  const contentWidth = globalSettings.contentWidth;
  const justify = globalSettings.contentPosition === 'center' ? 'center' : globalSettings.contentPosition === 'right' ? 'flex-end' : 'flex-start';

  return (
    <div
      className="editor-canvas p-6"
      style={{ backgroundColor: globalSettings.backgroundColor }}
      onDragOver={(e) => { e.preventDefault(); setDragOverCanvas(true); }}
      onDragLeave={() => setDragOverCanvas(false)}
      onDrop={handleCanvasDrop}
    >
      <div className="flex" style={{ justifyContent: justify }}>
        <div style={{ width: contentWidth, maxWidth: '100%' }} className="rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.04)] border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          {/* Header - minimal when empty */}
          <div className={rows.length === 0 ? 'py-3 px-4 border-b border-[hsl(var(--border))]' : 'rounded-t-lg p-4'} style={{ backgroundColor: globalSettings.headerBgColor }}>
            {rows.length === 0 && (
              <p className="text-xs font-medium text-muted-foreground tracking-wide uppercase">Email preview</p>
            )}
          </div>

          {/* Body - empty state: professional drop zone with icon + copy */}
          <div style={{ backgroundColor: globalSettings.bodyBgColor, fontFamily: globalSettings.defaultFont }} className={rows.length === 0 ? '' : 'min-h-[200px]'}>
            {rows.length === 0 ? (
              <div
                className={`flex flex-col items-center justify-center py-14 px-6 mt-0 mx-0 mb-0 transition-all duration-200 rounded-none border-0 border-t border-[hsl(var(--border))] ${dragOverCanvas ? 'bg-[hsl(var(--accent))]' : 'bg-[hsl(var(--muted))]/40'}`}
                style={{ borderBottom: '2px dashed hsl(var(--border))' }}
              >
                <div className={`flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${dragOverCanvas ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  <LayoutTemplate className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <p className="text-sm font-semibold text-foreground mb-1">Add content to your email</p>
                <p className="text-xs text-muted-foreground max-w-[240px] text-center">Drag rows or content blocks here to start building</p>
              </div>
            ) : (
              rows.map((row, rowIdx) => (
                <div key={row.id} className="group relative">
                  {/* Row toolbar */}
                  <div className="absolute -left-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1 z-10">
                    <button onClick={() => moveRow(rowIdx, -1)} className="p-1 rounded bg-card border border-border hover:bg-muted"><MoveUp className="w-3 h-3" /></button>
                    <button className="p-1 rounded bg-card border border-border cursor-grab"><GripVertical className="w-3 h-3" /></button>
                    <button onClick={() => moveRow(rowIdx, 1)} className="p-1 rounded bg-card border border-border hover:bg-muted"><MoveDown className="w-3 h-3" /></button>
                  </div>
                  <div className="absolute -right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1 z-10">
                    <button onClick={() => duplicateRow(rowIdx)} className="p-1 rounded bg-card border border-border hover:bg-muted"><Copy className="w-3 h-3" /></button>
                    <button onClick={() => deleteRow(rowIdx)} className="p-1 rounded bg-card border border-border hover:bg-destructive hover:text-destructive-foreground"><Trash2 className="w-3 h-3" /></button>
                  </div>

                  <div
                    className="flex gap-0 group-hover:outline group-hover:outline-2 group-hover:outline-primary/20 rounded transition-all"
                    style={{ padding: row.settings.padding, backgroundColor: row.settings.backgroundColor, gap: row.settings.columnGap }}
                  >
                    {row.columns.map((col, colIdx) => {
                      const widths = LAYOUT_COLUMNS[row.layout];
                      const isDragOver = dragOverRowIdx === rowIdx && dragOverColIdx === colIdx;
                      return (
                        <div
                          key={colIdx}
                          style={{ width: `${widths[colIdx]}%` }}
                          className={`min-h-[40px] rounded transition-colors ${col.length === 0 ? 'border border-dashed border-border' : ''} ${isDragOver ? 'bg-accent border-primary' : ''}`}
                          onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragOverRowIdx(rowIdx); setDragOverColIdx(colIdx); }}
                          onDragLeave={() => { setDragOverRowIdx(null); setDragOverColIdx(null); }}
                          onDrop={(e) => handleColumnDrop(e, rowIdx, colIdx)}
                        >
                          {col.length === 0 && (
                            <div className="flex items-center justify-center h-full text-xs text-muted-foreground p-4">
                              Drop blocks here
                            </div>
                          )}
                          {col.map((block, blockIdx) => (
                            <div
                              key={block.id}
                              className={`email-block-wrapper p-2 ${selectedBlockId === block.id ? 'selected' : ''}`}
                              onClick={(e) => { e.stopPropagation(); onSelectBlock(block.id); }}
                            >
                              <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 z-10">
                                <button onClick={(e) => { e.stopPropagation(); deleteBlock(rowIdx, colIdx, blockIdx); }}
                                  className="p-1 rounded bg-card border border-border hover:bg-destructive hover:text-destructive-foreground">
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              <BlockRenderer block={block} globalSettings={globalSettings} />
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer - clear separation, professional typography */}
          <div className={`rounded-b-xl border-t border-[hsl(var(--border))] ${rows.length === 0 ? 'pt-4 pb-6 px-6' : 'p-6'}`} style={{ backgroundColor: globalSettings.footerBgColor }}>
            <div className="text-center">
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                You received this email because you subscribed to our list. You can{' '}
                <a href="#" style={{ color: globalSettings.linkColor, textDecoration: globalSettings.linkUnderline ? 'underline' : 'none' }} className="hover:opacity-80 transition-opacity">unsubscribe</a>
                {' '}at any time.
              </p>
              <p className="text-xs text-muted-foreground/80 mt-2">{'{{SenderInfo}}'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
