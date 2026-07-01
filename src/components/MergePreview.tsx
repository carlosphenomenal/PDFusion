import { useState, useCallback, useRef } from 'react';
import { Download, Trash2, GripVertical, Layers, Move, Sparkles } from 'lucide-react';
import type { SelectedPage } from './PDFMerger';

interface MergePreviewProps {
  selectedPages: SelectedPage[];
  onReorder: (fromIndex: number, toIndex: number) => void;
  onRemove: (pageId: string) => void;
  onClear: () => void;
  onMerge: () => void;
  isMerging: boolean;
}

export function MergePreview({
  selectedPages,
  onReorder,
  onRemove,
  onClear,
  onMerge,
  isMerging,
}: MergePreviewProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
  const dragNodeRef = useRef<HTMLDivElement | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setDragIndex(index);
    dragNodeRef.current = e.target as HTMLDivElement;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragIndex(null);
    setDropTargetIndex(null);
    dragNodeRef.current = null;
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragIndex !== null && index !== dragIndex) {
      setDropTargetIndex(index);
    }
  }, [dragIndex]);

  const handleDrop = useCallback(
    (e: React.DragEvent, dropIndex: number) => {
      e.preventDefault();
      if (dragIndex !== null && dragIndex !== dropIndex) {
        onReorder(dragIndex, dropIndex);
      }
      setDragIndex(null);
      setDropTargetIndex(null);
    },
    [dragIndex, onReorder]
  );

  const handleDragLeave = useCallback(() => {
    setDropTargetIndex(null);
  }, []);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-500" />
          <h2 className="text-sm font-semibold text-white">
            Merge Order
          </h2>
          <span className="text-xs bg-slate-700 px-2 py-0.5 rounded-full text-slate-300">
            {selectedPages.length}
          </span>
        </div>
        {selectedPages.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all flex items-center gap-1"
          >
            <Trash2 className="w-3 h-3" />
            Clear All
          </button>
        )}
      </div>

      {/* Page List */}
      <div className="flex-1 overflow-y-auto p-4">
        {selectedPages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center py-8">
            <Move className="w-10 h-10 mb-3 opacity-50" />
            <p className="text-sm font-medium">No pages selected</p>
            <p className="text-xs text-slate-600 mt-1 px-4">
              Click pages from your document to add them here
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Drop zone at top */}
            {dropTargetIndex === 0 && dragIndex !== 0 && (
              <div className="h-12 bg-amber-500/20 border-2 border-dashed border-amber-500 rounded-xl" />
            )}

            {selectedPages.map((page, index) => (
              <div key={page.id}>
                <div
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragEnd={handleDragEnd}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragLeave={handleDragLeave}
                  className={`flex items-center gap-3 p-2 rounded-xl transition-all cursor-grab active:cursor-grabbing ${
                    dragIndex === index
                      ? 'bg-amber-500/20 opacity-50 scale-95'
                      : dropTargetIndex === index
                      ? 'bg-amber-500/10 border border-amber-500/30'
                      : 'bg-slate-700/30 hover:bg-slate-700/50'
                  }`}
                >
                  {/* Drag Handle */}
                  <div className="p-1 text-slate-500">
                    <GripVertical className="w-4 h-4" />
                  </div>

                  {/* Order Number */}
                  <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-slate-900">
                      {index + 1}
                    </span>
                  </div>

                  {/* Thumbnail */}
                  <div className="w-10 h-14 rounded-lg overflow-hidden bg-slate-600 shrink-0">
                    <img
                      src={page.thumbnail}
                      alt={`Page ${page.pageNumber}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">
                      {page.pdfName}
                    </p>
                    <p className="text-xs text-slate-500">
                      Page {page.pageNumber}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemove(page.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Drop zone between items */}
                {index < selectedPages.length - 1 && dropTargetIndex === index + 1 && (
                  <div className="h-12 bg-amber-500/20 border-2 border-dashed border-amber-500 rounded-xl my-2" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer with Merge Button */}
      <div className="px-5 py-4 border-t border-slate-700/50 bg-slate-900/30">
        <button
          onClick={onMerge}
          disabled={selectedPages.length === 0 || isMerging}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
            selectedPages.length > 0
              ? 'bg-linear-to-r from-amber-500 to-orange-500 text-slate-900 hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-orange-500/20'
              : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
          }`}
        >
          {isMerging ? (
            <>
              <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
              <span>Merging...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              <span>Download Merged PDF</span>
            </>
          )}
        </button>
        {selectedPages.length > 0 && (
          <p className="text-xs text-slate-500 text-center mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" />
            {selectedPages.length} page{selectedPages.length !== 1 ? 's' : ''} in merge order
          </p>
        )}
      </div>
    </div>
  );
}
