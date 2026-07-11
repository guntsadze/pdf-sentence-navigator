# PDF Sentence Navigator

PDF Sentence Navigator is a lightweight Chrome extension that turns a PDF into a focused, sentence-by-sentence reading experience. It intercepts PDF navigation, extracts document text with the bundled PDF.js runtime, and lets readers move through sentences using the `Tab` key with automatic smooth scrolling.

The project is built with plain JavaScript and native browser APIs; there are no frameworks, build tools, bundlers, or external processing services.

## Core Features

- **Two PDF input paths** - automatically opens navigated PDF URLs in the navigator, or accepts a local `.pdf` file through the file picker.
- **Client-side PDF parsing** - uses the included PDF.js library and worker to load PDF data and extract text page by page directly in the browser.
- **Sentence-level reading** - splits extracted text into punctuation-delimited sentences (`.`, `!`, `?`) and renders each sentence as a focusable element.
- **Keyboard navigation** - press `Tab` for the next sentence or `Shift` + `Tab` for the previous sentence; navigation wraps at the beginning and end of the document.
- **Focused, smooth reading** - the active sentence receives browser focus and is brought into view with smooth, nearest-edge scrolling.
- **Click-to-focus support** - click any rendered sentence to make it the current navigation point.
- **Native PDF fallback** - choose the original browser PDF view when opening a remote PDF instead of using sentence navigation.
- **No build step** - load the repository directly as an unpacked extension in Chrome.

## Architecture

This is a pure JavaScript Chrome Extension using **Manifest V3** and browser-native ES modules. `viewer.html` loads the locally bundled PDF.js module and the application entry point; the background service worker redirects PDF navigations to that viewer.

```text
pdf-sentence-navigator/
|-- manifest.json                         # Manifest V3 extension configuration
|-- viewer.html                           # Navigator UI and ES module entry document
|-- main.js                               # PDF input orchestration and view selection
|-- README.md
`-- src/
    |-- background/
    |   `-- background.js                 # Redirects top-level PDF navigations to viewer.html
    |-- features/
    |   |-- index.js                      # Feature module re-exports
    |   `-- pdf-navigator/
    |       |-- pdf-processor.js          # PDF download, PDF.js extraction, native-view URL helper
    |       |-- text-renderer.js          # Sentence splitting and focusable DOM rendering
    |       |-- navigator.js              # Tab / Shift+Tab focus and scrolling behavior
    |       `-- css/
    |           `-- style.css             # Navigator-specific styling
    `-- shared/
        |-- libs/
        |   |-- pdf.min.js                # Bundled PDF.js runtime
        |   `-- pdf.worker.min.js         # Bundled PDF.js worker
        `-- style/
            `-- global.css                # Shared application styling
```

### Runtime Flow

1. The Manifest V3 background service worker observes top-level navigations to `.pdf` URLs.
2. Unless the URL includes `native=true`, it replaces the tab URL with `viewer.html?file=<encoded-pdf-url>`.
3. The viewer presents a choice: use sentence navigation or open the PDF in Chrome's native viewer. Local files can also be selected with the file input.
4. For sentence navigation, the PDF is read as an `ArrayBuffer`. PDF.js reads each page and combines its text items into one text string.
5. The renderer splits text with a punctuation-based regular expression, then creates a focusable `<span>` for every non-empty sentence.
6. The navigation module maintains the current sentence index. `Tab` and `Shift` + `Tab` update that index, focus the relevant span, and call `scrollIntoView()` with smooth scrolling.

## Installation and Local Deployment

### Prerequisites

- Google Chrome (or another Chromium-based browser with Chrome extension developer tools)
- A local clone or downloaded copy of this repository

### Load the extension in Chrome

1. Download or clone this repository to a permanent local folder.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable the **Developer mode** toggle in the top-right corner.
4. Click **Load unpacked**.
5. Select the repository root - the folder that contains `manifest.json`, `viewer.html`, and `main.js`.
6. Confirm that **PDF Sentence Navigator** appears in the extensions list.
7. Open a direct URL ending in `.pdf`, or open the extension viewer and select a local PDF file.
8. When a remote PDF is intercepted, choose **Navigate by sentences** to use the custom reader, or choose **Original PDF** to use Chrome's native PDF viewer.

### Apply local changes

Because the extension is loaded unpacked, edits are immediately available on disk. After changing JavaScript, HTML, CSS, or `manifest.json`, return to `chrome://extensions/` and click the extension's reload button before testing again.

## Privacy & Security

PDF Sentence Navigator is designed as a local-first reader:

- **Zero external API or cloud-processing calls:** the extension does not send PDFs, extracted text, reading activity, or analytics to any third-party service.
- **In-memory processing:** PDF bytes and extracted text are handled in the active browser context and are not persisted by the application.
- **Bundled parsing runtime:** PDF.js and its worker are packaged in `src/shared/libs/`; no parser code is loaded from a CDN.
- **No application data collection:** the extension does not implement telemetry, accounts, tracking, or a backend.
- **Remote-PDF clarification:** when you navigate to a remote PDF, Chrome must request that PDF from its original URL. After retrieval, parsing and sentence navigation happen locally; the extension does not upload the document anywhere.
- **Native fallback safety:** appending `native=true` bypasses the interception rule, allowing the document to open in Chrome's built-in PDF viewer.

## Permissions

The manifest declares `tabs`, `webNavigation`, and `storage`, plus `<all_urls>` host access. The navigation and host permissions allow the background service worker to detect and redirect direct PDF navigations. The current application does not store user document content or reading data.

## Technology Stack

- Chrome Extensions Manifest V3
- Vanilla JavaScript with ES modules
- Browser-native DOM, Fetch, File, and scrolling APIs
- Bundled PDF.js runtime and worker

## License

No license file is currently included. Add a license before distributing or accepting external contributions.
