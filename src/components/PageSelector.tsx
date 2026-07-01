import { useCallback } from 'react';
import { Plus, Layers } from 'lucide-react';
import type { PDFFile, SelectedPage } from './PDFMerger';

interface PageSelectorProps {
  pdf: PDFFile;
  selectedPages: SelectedPage[];
  onAddPage: (page: SelectedPage) => void;
  onRemovePage: (pageId: string) => void;
}

export function PageSelector({ pdf, selectedPages, onAddPage, onRemovePage }: PageSelectorProps) {
  const isPageSelected = useCallback(
    (pageNumber: number) => {
      return selectedPages.some(
        (p) => p.pdfId === pdf.id && p.pageNumber === pageNumber
      );
    },
    [selectedPages, pdf.id]
  );

  const getSelectedPageIndex = useCallback(
    (pageNumber: number) => {
      return selectedPages.findIndex(
        (p) => p.pdfId === pdf.id && p.pageNumber === pageNumber
      );
    },
    [selectedPages, pdf.id]
  );

  const handlePageClick = useCallback(
    (pageNumber: number, thumbnail: string) => {
      const pageId = `${pdf.id}-page-${pageNumber}`;
      const isSelected = isPageSelected(pageNumber);

      if (isSelected) {
        const existingPage = selectedPages.find(
          (p) => p.pdfId === pdf.id && p.pageNumber === pageNumber
        );
        if (existingPage) {
          onRemovePage(existingPage.id);
        }
      } else {
        onAddPage({
          id: pageId,
          pdfId: pdf.id,
          pdfName: pdf.name,
          pageNumber,
          thumbnail,
        });
      }
    },
    [pdf, isPageSelected, selectedPages, onAddPage, onRemovePage]
  );

  const handleAddAllClick = useCallback(() => {
    pdf.thumbnails.forEach((thumbnail, index) => {
      if (!isPageSelected(index + 1)) {
        onAddPage({
          id: `${pdf.id}-page-${index + 1}`,
          pdfId: pdf.id,
          pdfName: pdf.name,
          pageNumber: index + 1,
          thumbnail,
        });
      }
    });
  }, [pdf, isPageSelected, onAddPage]);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-500" />
            Select Pages
          </h2>
          <p className="text-xs text-slate-500 truncate mt-0.5 max-w-48">{pdf.name}</p>
        </div>
        <button
          onClick={handleAddAllClick}
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-all flex items-center gap-1"
        >
          <Plus className="w-3 h-3" />
          Add All
        </button>
      </div>

      {/* Page Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-3 gap-3">
          {pdf.thumbnails.map((thumbnail, index) => {
            const isSelected = isPageSelected(index + 1);
            const orderIndex = getSelectedPageIndex(index + 1);

            return (
              <button
                key={index}
                onClick={() => handlePageClick(index + 1, thumbnail)}
                className={`relative group rounded-xl overflow-hidden transition-all ${
                  isSelected
                    ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-slate-800'
                    : 'hover:ring-2 hover:ring-slate-500 hover:ring-offset-2 hover:ring-offset-slate-800'
                }`}
              >
                {/* Thumbnail */}
                <div className="aspect-3/4 bg-slate-700 overflow-hidden">
                  <img
                    src={thumbnail}
                    alt={`Page ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Page Number */}
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent px-2 py-2">
                  <span className="text-xs font-medium text-white">
                    Page {index + 1}
                  </span>
                </div>

                {/* Selection Indicator */}
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-xs font-bold text-slate-900">
                      {orderIndex + 1}
                    </span>
                  </div>
                )}

                {/* Hover Action */}
                {!isSelected && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                      <Plus className="w-4 h-4 text-slate-900" />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-700/50 bg-slate-900/30">
        <p className="text-xs text-slate-500 text-center">
          {pdf.pageCount} pages available • Click to select/deselect
        </p>
      </div>
    </div>
  );
}
