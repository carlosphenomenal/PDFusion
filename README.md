# PDFusion

PDFusion is a browser-based PDF merger built with React, Vite, TypeScript, and Tailwind CSS. It lets you upload one or more PDF files, browse pages from each document, pick pages in any order, reorder the final sequence, and download a merged PDF directly from the browser.

## Features

- Drag and drop or click to upload multiple PDF files.
- Preview pages as thumbnails and select or deselect them individually.
- Add all pages from a document with one click.
- Reorder selected pages with drag and drop.
- Remove individual pages or clear the merge queue.
- Download the merged document without a backend.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- pdf-lib for reading and merging PDFs
- lucide-react for icons

## Getting Started

### Prerequisites

- Node.js 18+ or Bun

### Install

```bash
bun install
```

### Development

```bash
bun run dev
```

### Production Build

```bash
bun run build
```

### Preview the Build

```bash
bun run preview
```

## How It Works

1. Upload one or more PDF files.
2. Select the pages you want to include.
3. Reorder the selected pages in the merge preview.
4. Click download to create the merged PDF.

## Project Structure

- `src/App.tsx` sets up the page layout.
- `src/components/PDFMerger.tsx` coordinates upload, selection, and merging.
- `src/components/PDFUpload.tsx` handles file import and thumbnail generation.
- `src/components/PageSelector.tsx` shows the pages in the active PDF.
- `src/components/MergePreview.tsx` manages the final merge order.

## Notes

- The app works entirely in the browser.
- PDF thumbnails are lightweight generated previews, not full PDF renders.
- Corrupted or password-protected files may fail to load.
