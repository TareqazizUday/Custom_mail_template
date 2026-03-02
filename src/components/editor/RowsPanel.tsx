import type { RowLayout } from '@/types/editor';

const ROW_TYPES: { layout: RowLayout; label: string; cols: number[] }[] = [
  { layout: '1-col', label: '1 column', cols: [100] },
  { layout: '2-col-equal', label: '2 columns', cols: [50, 50] },
  { layout: '2-col-1-2', label: '2 columns', cols: [33, 67] },
  { layout: '2-col-2-1', label: '2 columns', cols: [67, 33] },
  { layout: '3-col', label: '3 columns', cols: [33, 33, 33] },
  { layout: '4-col', label: '4 columns', cols: [25, 25, 25, 25] },
];

export default function RowsPanel() {
  const handleDragStart = (e: React.DragEvent, layout: RowLayout) => {
    e.dataTransfer.setData('application/row-layout', layout);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="p-4">
      <p className="text-sm text-muted-foreground mb-4">Drag and drop rows onto the page</p>
      <div className="grid grid-cols-2 gap-3">
        {ROW_TYPES.map(({ layout, label, cols }) => (
          <div
            key={layout}
            draggable
            onDragStart={(e) => handleDragStart(e, layout)}
            className="row-item"
          >
            <div className="flex gap-1 w-full">
              {cols.map((width, i) => (
                <div
                  key={i}
                  className="h-5 rounded-sm bg-primary"
                  style={{ width: `${width}%` }}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
