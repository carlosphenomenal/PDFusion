import { useCallback, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, Loader2 } from 'lucide-react';
import type { PDFFile } from './PDFMerger';

interface PDFUploadProps {
  onPdfsLoaded: (pdfs: PDFFile[]) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}

export function PDFUpload({ onPdfsLoaded, fileInputRef }: PDFUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateThumbnails = async (pdfDoc: PDFDocument): Promise<string[]> => {
    const thumbnails: string[] = [];
    const pages = pdfDoc.getPages();

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      const { width, height } = page.getSize();
      const scale = 150 / Math.max(width, height);

      // Create a simple placeholder thumbnail since we can't render actual PDF pages without canvas
      // In a real app, you'd use pdf.js for rendering
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(width * scale));
      canvas.height = Math.max(1, Math.floor(height * scale));
      const ctx = canvas.getContext('2d');

      if (ctx) {
        // Create a gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#f8fafc');
        gradient.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add page number
        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), canvas.width / 2, canvas.height / 2);

        // Add border
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
      }

      thumbnails.push(canvas.toDataURL('image/png'));
    }

    return thumbnails;
  };

  const processFiles = useCallback(async (files: FileList) => {
    setIsLoading(true);
    setError(null);

    try {
      const pdfFiles: PDFFile[] = [];

      for (const file of Array.from(files)) {
        if (file.type !== 'application/pdf') {
          continue;
        }

        try {
          const arrayBuffer = await file.arrayBuffer();
          const pdfDoc = await PDFDocument.load(arrayBuffer);
          const thumbnails = await generateThumbnails(pdfDoc);

          pdfFiles.push({
            id: `${file.name}-${Date.now()}-${Math.random()}`,
            name: file.name,
            file,
            pageCount: pdfDoc.getPageCount(),
            pdfDoc,
            thumbnails,
          });
        } catch (err) {
          console.error(`Failed to load ${file.name}:`, err);
          setError(`Failed to load "${file.name}". It may be corrupted or password-protected.`);
        }
      }

      if (pdfFiles.length > 0) {
        onPdfsLoaded(pdfFiles);
      }
    } finally {
      setIsLoading(false);
    }
  }, [onPdfsLoaded]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        processFiles(e.target.files);
      }
    },
    [processFiles]
  );

  return (
    <div className="relative">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative border-2 border-dashed rounded-2xl p-8 transition-all ${
          isDragOver
            ? 'border-amber-500 bg-amber-500/10'
            : 'border-slate-600 hover:border-slate-500 bg-slate-800/30'
        }`}
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-6">
            <Loader2 className="w-10 h-10 text-amber-500 animate-spin mb-3" />
            <p className="text-sm text-slate-400">Processing PDFs...</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center justify-center text-center">
              <div
                className={`p-4 rounded-2xl mb-4 transition-all ${
                  isDragOver ? 'bg-amber-500/20' : 'bg-slate-700/50'
                }`}
              >
                <Upload
                  className={`w-8 h-8 transition-colors ${
                    isDragOver ? 'text-amber-400' : 'text-slate-400'
                  }`}
                />
              </div>
              <p className="text-sm font-medium text-white mb-1">
                {isDragOver ? 'Drop to upload' : 'Upload PDF files'}
              </p>
              <p className="text-xs text-slate-500">
                Drag and drop or click to browse
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              multiple
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </>
        )}
      </div>

      {error && (
        <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}
    </div>
  );
}
