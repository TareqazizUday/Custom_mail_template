import { Type, AlignLeft, Star, ImageIcon, Play, MousePointerClick, Share2, Minus, Code } from 'lucide-react';
import type { BlockType } from '@/types/editor';

const BLOCKS: { type: BlockType; label: string; icon: React.ElementType }[] = [
  { type: 'title', label: 'Title', icon: Type },
  { type: 'text', label: 'Text', icon: AlignLeft },
  { type: 'logo', label: 'Logo', icon: Star },
  { type: 'image', label: 'Image', icon: ImageIcon },
  { type: 'video', label: 'Video', icon: Play },
  { type: 'button', label: 'Button', icon: MousePointerClick },
  { type: 'social', label: 'Social follow', icon: Share2 },
  { type: 'divider', label: 'Divider', icon: Minus },
  { type: 'code', label: 'Code', icon: Code },
];

export default function ContentPanel() {
  const handleDragStart = (e: React.DragEvent, type: BlockType) => {
    e.dataTransfer.setData('application/block-type', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="p-4">
      <p className="text-sm text-muted-foreground mb-4">Drag and drop content onto the page</p>
      <div className="grid grid-cols-3 gap-3">
        {BLOCKS.map(({ type, label, icon: Icon }) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            className="block-item"
          >
            <Icon className="w-5 h-5 text-primary" />
            <span className="text-xs font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
