# PDFusion

A fast, client-side PDF merger that runs entirely in your browser. Upload PDFs, pick and reorder only the pages you need, and download a perfectly merged file instantly. No server, no cloud uploads, no privacy headaches.

## Overview

PDFusion lets you combine multiple PDF documents into a single file by selecting exactly which pages you want and in what order. Everything happens right inside your browser using the **pdf-lib** library, so your files never touch a remote server. It's a straightforward tool for anyone who needs to stitch together PDFs without installing bloated software or worrying about file size limits and data leaks.

## Architecture

```mermaid
flowchart LR
  User["User"]
  Browser["Web Browser"]
  Upload["Upload PDFs"]
  Preview["Preview & Select Pages"]
  Reorder["Rearrange Pages"]
  Merge["Merge Pages"]
  Download["Download PDF"]

  User --> Browser
  Browser --> Upload --> Preview
  Preview --> Reorder --> Merge --> Download

  style User fill:#1e1b4b,stroke:#6366f1,stroke-width:2px,color:#fff
  style Browser fill:#1e1b4b,stroke:#6366f1,stroke-width:2px,color:#fff
  style Upload fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
  style Preview fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
  style Reorder fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
  style Merge fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
  style Download fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
```

## Installation

To run PDFusion locally, you'll need Node.js 18+ or [Bun](https://bun.sh).

1. Clone the repository:
   ```bash
   git clone https://github.com/carlosphenomenal/PDFusion.git
   cd PDFusion
   ```
2. Install dependencies:
   ```bash
   bun install
   ```
3. Start the development server:
   ```bash
   bun run dev
   ```
4. Open your browser and visit `http://localhost:5173`.

For a production build, run:
```bash
bun run build
```
The output will be in the `dist/` folder, ready to be served by any static file server.

## Usage

1. **Upload PDFs**: Drag and drop your PDF files onto the upload area, or click to browse and select files from your computer.
2. **Select a document**: Click on an uploaded document in the left sidebar to browse its pages.
3. **Pick pages**: In the middle panel, click individual page thumbnails to add them to your merge order. Use the "Add All" button to include every page.
4. **Reorder pages**: In the merge preview panel on the right, drag and drop pages to arrange them in the exact sequence you want.
5. **Merge and download**: Click the "Download Merged PDF" button. The browser will combine all selected pages and prompt you to save the final PDF.

The app works entirely offline once loaded, and no data is ever sent to a server.

## Features

- **Drag-and-drop PDF upload** with real-time processing and validation.
- **Client-side thumbnail generation** that gives you a visual preview of every page.
- **Select or deselect pages** individually, or add all pages from a document in one click.
- **Reorder pages by dragging** them in the merge preview for precise control over the final sequence.
- **Instant merging** creates the final PDF entirely in your browser, with no waiting for a server.
- **Error handling** gracefully informs you about corrupted or password-protected files.

### How merging works

```mermaid
sequenceDiagram
  actor User
  participant Browser
  participant pdf-lib

  User->>Browser: Click "Download Merged PDF"
  Browser->>pdf-lib: Create empty PDF document
  loop For each selected page
    Browser->>pdf-lib: Copy page from source document
    pdf-lib-->>Browser: Copied page
  end
  Browser->>pdf-lib: Save merged PDF into memory
  pdf-lib-->>Browser: Raw PDF bytes
  Browser->>User: Trigger download
```

## Technologies Used

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev) | User interface |
| [TypeScript](https://www.typescriptlang.org) | Type safety and tooling |
| [Vite](https://vitejs.dev) | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com) | Styling and layout |
| [pdf-lib](https://pdf-lib.js.org) | PDF parsing and manipulation |
| [Lucide React](https://lucide.dev) | Icons |

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request. For larger changes, it's a good idea to discuss them first so we can align on the approach.

## Author

Built with care by [Carlos Phenomenal](https://github.com/carlosphenomenal).

## Badges

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232a?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://dokugen.samueltuoyo.com)