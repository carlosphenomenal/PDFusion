import { PDFMerger } from './components/PDFMerger';
import { FileUp, Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/20">
                <FileUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">PDF Merge Pro</h1>
                <p className="text-xs text-slate-400">Select pages, create custom PDFs</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Drag & drop to reorder</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <PDFMerger />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-slate-500 text-sm">
          Upload PDFs, select pages in any order, merge and download
        </div>
      </footer>
    </div>
  );
}

export default App;
