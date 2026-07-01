import { useState, useCallback, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import {
  FileText,
  Plus,
  Trash2,
  Layers,
  Eye,
} from 'lucide-react';
import { PDFUpload } from './PDFUpload';
import { PageSelector } from './PageSelector';
import { MergePreview } from './MergePreview';

export interface PDFFile {
  id: string;
  name: string;
  file: File;
  pageCount: number;
  pdfDoc: PDFDocument;
  thumbnails: string[];
}

export interface SelectedPage {
  id: string;
  pdfId: string;
  pdfName: string;
  pageNumber: number;
  thumbnail: string;
}

export function PDFMerger() {
  const [pdfs, setPdfs] = useState<PDFFile[]>([]);
  const [selectedPages, setSelectedPages] = useState<SelectedPage[]>([]);
  const [activePdfId, setActivePdfId] = useState<string | null>(null);
  const [isMerging, setIsMerging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePdfsLoaded = useCallback((newPdfs: PDFFile[]) => {
    setPdfs((prev) => [...prev, ...newPdfs]);
    if (newPdfs.length > 0 && !activePdfId) {
      setActivePdfId(newPdfs[0].id);
    }
  }, [activePdfId]);

  const handleRemovePdf = useCallback((pdfId: string) => {
    setPdfs((prev) => prev.filter((p) => p.id !== pdfId));
    setSelectedPages((prev) => prev.filter((p) => p.pdfId !== pdfId));
    setActivePdfId((prev) => (prev === pdfId ? null : prev));
  }, []);

  const handleAddPage = useCallback((page: SelectedPage) => {
    setSelectedPages((prev) => [...prev, page]);
  }, []);

  const handleRemovePage = useCallback((pageId: string) => {
    setSelectedPages((prev) => prev.filter((p) => p.id !== pageId));
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedPages([]);
  }, []);

  const handleReorderPages = useCallback((fromIndex: number, toIndex: number) => {
    setSelectedPages((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(fromIndex, 1);
      result.splice(toIndex, 0, removed);
      return result;
    });
  }, []);

  const handleMerge = async () => {
    if (selectedPages.length === 0) return;

    setIsMerging(true);
    try {
      const mergedPdf = await PDFDocument.create();

      for (const selectedPage of selectedPages) {
        const pdfFile = pdfs.find((p) => p.id === selectedPage.pdfId);
        if (pdfFile) {
          const [copiedPage] = await mergedPdf.copyPages(pdfFile.pdfDoc, [selectedPage.pageNumber - 1]);
          mergedPdf.addPage(copiedPage);
        }
      }

      const pdfBytes = await mergedPdf.save();
      const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `merged-${Date.now()}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error merging PDFs:', error);
      alert('Failed to merge PDFs. Please try again.');
    } finally {
      setIsMerging(false);
    }
  };

  const activePdf = pdfs.find((p) => p.id === activePdfId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Panel - PDF Upload & Document List */}
      <div className="lg:col-span-1 space-y-6">
        <PDFUpload onPdfsLoaded={handlePdfsLoaded} fileInputRef={fileInputRef} />

        {/* Uploaded Documents List */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-700/50">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-500" />
              Uploaded Documents ({pdfs.length})
            </h2>
          </div>
          <div className="divide-y divide-slate-700/50 max-h-80 overflow-y-auto">
            {pdfs.length === 0 ? (
              <div className="px-5 py-8 text-center text-slate-500">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No documents uploaded yet</p>
              </div>
            ) : (
              pdfs.map((pdf) => (
                <button
                  key={pdf.id}
                  onClick={() => setActivePdfId(pdf.id)}
                  className={`w-full px-5 py-4 flex items-center gap-3 transition-all group ${
                    activePdfId === pdf.id
                      ? 'bg-amber-500/10 border-l-2 border-amber-500'
                      : 'hover:bg-slate-700/30'
                  }`}
                >
                  <FileText className="w-5 h-5 text-slate-400" />
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium text-white truncate">{pdf.name}</p>
                    <p className="text-xs text-slate-500">{pdf.pageCount} pages</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemovePdf(pdf.id);
                    }}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </button>
              ))
            )}
          </div>
          {pdfs.length > 0 && (
            <div className="px-5 py-3 border-t border-slate-700/50">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                Add more PDFs
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Middle Panel - Page Selection */}
      <div className="lg:col-span-1">
        {activePdf ? (
          <PageSelector
            pdf={activePdf}
            selectedPages={selectedPages}
            onAddPage={handleAddPage}
            onRemovePage={handleRemovePage}
          />
        ) : (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 h-full flex items-center justify-center min-h-96">
            <div className="text-center text-slate-500 px-6">
              <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm font-medium">Select a document to view pages</p>
              <p className="text-xs text-slate-600 mt-1">Click on a PDF from the list to browse its pages</p>
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - Merge Preview */}
      <div className="lg:col-span-1">
        <MergePreview
          selectedPages={selectedPages}
          onReorder={handleReorderPages}
          onRemove={handleRemovePage}
          onClear={handleClearAll}
          onMerge={handleMerge}
          isMerging={isMerging}
        />
      </div>
    </div>
  );
}
