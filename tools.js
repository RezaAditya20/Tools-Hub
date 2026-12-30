// Shared tool list - single source for index.html cards and navbar.js menu.
// Edit a tool here; both the home grid and the sidebar read from this file.
window.ToolHub = {
  categories: ["Data & Comparison", "Documents & OCR", "Academic", "Utilities"],
  tools: [
  {
    "title": "Data Comparer",
    "desc": "Bandingkan data antar file",
    "href": "page/Data-Comparer.html",
    "c1": "#f87171",
    "category": "Data & Comparison",
    "lucide": "table-2",
    "icon": "<rect x=\"9\" y=\"28\" width=\"8\" height=\"14\" rx=\"2\" fill=\"#dc2626\"/><rect x=\"20\" y=\"20\" width=\"8\" height=\"22\" rx=\"2\" fill=\"#f87171\"/><rect x=\"31\" y=\"10\" width=\"8\" height=\"32\" rx=\"2\" fill=\"#fecaca\"/>"
  },
  {
    "title": "Excel Compare",
    "desc": "Bandingkan isi file Excel",
    "href": "page/Excel-Compare.html",
    "c1": "#34d399",
    "category": "Data & Comparison",
    "lucide": "file-spreadsheet",
    "icon": "<rect x=\"8\" y=\"6\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#d1fae5\"/><rect x=\"12\" y=\"11\" width=\"24\" height=\"3\" rx=\"1\" fill=\"#10b981\"/><rect x=\"12\" y=\"18\" width=\"24\" height=\"3\" rx=\"1\" fill=\"#10b981\"/><rect x=\"12\" y=\"25\" width=\"24\" height=\"3\" rx=\"1\" fill=\"#10b981\"/><path fill=\"#059669\" d=\"M18 38l4 4 8-8-1.6-1.6-6.4 6.4-2.4-2.4z\"/>"
  },
  {
    "title": "Subject Comparer",
    "desc": "Bandingkan mata pelajaran",
    "href": "page/Subject-Comparer.html",
    "c1": "#c084fc",
    "category": "Data & Comparison",
    "lucide": "layers",
    "icon": "<path fill=\"#9333ea\" d=\"M10 12l16-6v28l-16 6z\"/><path fill=\"#c084fc\" d=\"M38 12l-12-4v28l12 4z\"/><path fill=\"#d8b4fe\" d=\"M10 12l10-4v28l-10 4z\"/>"
  },
  {
    "title": "Query Data Update",
    "desc": "Query dan update data dengan mudah",
    "href": "page/Query-Data-Update.html",
    "c1": "#818cf8",
    "category": "Data & Comparison",
    "lucide": "database",
    "icon": "<ellipse cx=\"24\" cy=\"12\" rx=\"14\" ry=\"5\" fill=\"#4f46e5\"/><rect x=\"10\" y=\"12\" width=\"28\" height=\"8\" fill=\"#4f46e5\"/><ellipse cx=\"24\" cy=\"20\" rx=\"14\" ry=\"5\" fill=\"#4f46e5\"/><rect x=\"10\" y=\"20\" width=\"28\" height=\"8\" fill=\"#818cf8\"/><ellipse cx=\"24\" cy=\"28\" rx=\"14\" ry=\"5\" fill=\"#818cf8\"/><rect x=\"10\" y=\"28\" width=\"28\" height=\"8\" fill=\"#a5b4fc\"/><ellipse cx=\"24\" cy=\"36\" rx=\"14\" ry=\"5\" fill=\"#a5b4fc\"/>"
  },
  {
    "title": "Document Scanner",
    "desc": "Auto-crop & perjelas teks dokumen (OpenCV.js)",
    "href": "page/Document-Scanner.html",
    "c1": "#34d399",
    "category": "Documents & OCR",
    "lucide": "scan",
    "icon": "<rect x=\"9\" y=\"6\" width=\"30\" height=\"36\" rx=\"3\" fill=\"#d1fae5\"/><rect x=\"13\" y=\"10\" width=\"22\" height=\"28\" rx=\"1\" fill=\"#34d399\"/><path d=\"M30 6l8-2-2 8z\" fill=\"#059669\"/><rect x=\"16\" y=\"15\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#065f46\"/><rect x=\"16\" y=\"21\" width=\"16\" height=\"2.5\" rx=\"1\" fill=\"#065f46\"/><rect x=\"16\" y=\"27\" width=\"11\" height=\"2.5\" rx=\"1\" fill=\"#065f46\"/>"
  },
  {
    "title": "OCR",
    "desc": "Ekstrak teks dari gambar (Tesseract.js)",
    "href": "page/OCR.html",
    "c1": "#38bdf8",
    "category": "Documents & OCR",
    "lucide": "scan-eye",
    "icon": "<rect x=\"8\" y=\"8\" width=\"32\" height=\"32\" rx=\"4\" fill=\"#e0f2fe\"/><circle cx=\"24\" cy=\"22\" r=\"8\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"22\" r=\"3\" fill=\"#0284c7\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"4\" rx=\"1\" fill=\"#38bdf8\"/><rect x=\"28\" y=\"6\" width=\"6\" height=\"4\" rx=\"1\" fill=\"#38bdf8\"/><rect x=\"10\" y=\"36\" width=\"28\" height=\"3\" rx=\"1.5\" fill=\"#7dd3fc\"/>"
  },
  {
    "title": "HTML Report Inspector",
    "desc": "Inspeksi dan hover-preview kode HTML rapor",
    "href": "page/HTML-Report-Inspector.html",
    "c1": "#f472b6",
    "category": "Documents & OCR",
    "lucide": "file-code",
    "icon": "<rect x=\"8\" y=\"6\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#fce7f3\"/><text x=\"24\" y=\"22\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#db2777\" font-family=\"monospace\">&lt;/&gt;</text><rect x=\"12\" y=\"28\" width=\"24\" height=\"3\" rx=\"1\" fill=\"#f472b6\"/><rect x=\"12\" y=\"34\" width=\"16\" height=\"3\" rx=\"1\" fill=\"#f9a8d4\"/>"
  },
  {
    "title": "Extract Subjects",
    "desc": "Ekstrak daftar mata pelajaran",
    "href": "page/Extract-Subjects.html",
    "c1": "#fb923c",
    "category": "Academic",
    "lucide": "folder-tree",
    "icon": "<path fill=\"#ea580c\" d=\"M8 14a4 4 0 0 1 4-4h6l3 4h19a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z\"/><rect x=\"14\" y=\"27\" width=\"20\" height=\"3\" rx=\"1\" fill=\"#fdba74\"/><rect x=\"14\" y=\"34\" width=\"14\" height=\"3\" rx=\"1\" fill=\"#fdba74\"/>"
  },
  {
    "title": "Kalender Akademik",
    "desc": "Buat jadwal kalender akademik",
    "href": "page/Kalender-Akademik.html",
    "c1": "#60a5fa",
    "category": "Academic",
    "lucide": "calendar",
    "icon": "<rect x=\"8\" y=\"10\" width=\"32\" height=\"32\" rx=\"4\" fill=\"#dbeafe\"/><rect x=\"8\" y=\"10\" width=\"32\" height=\"10\" rx=\"4\" fill=\"#60a5fa\"/><rect x=\"12\" y=\"6\" width=\"4\" height=\"7\" rx=\"2\" fill=\"#2563eb\"/><rect x=\"32\" y=\"6\" width=\"4\" height=\"7\" rx=\"2\" fill=\"#2563eb\"/><rect x=\"12\" y=\"26\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#2563eb\"/><rect x=\"21\" y=\"26\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#2563eb\"/><rect x=\"30\" y=\"26\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#2563eb\"/><rect x=\"12\" y=\"35\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#3b82f6\"/><rect x=\"21\" y=\"35\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#3b82f6\"/><rect x=\"30\" y=\"35\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#3b82f6\"/>"
  },
  {
    "title": "Italic Fixer",
    "desc": "Bungkus kosakata Inggris pakai tag <i>&lt;i&gt;</i>",
    "href": "page/Italic-Fixer.html",
    "c1": "#a78bfa",
    "category": "Academic",
    "lucide": "italic",
    "icon": "<rect x=\"8\" y=\"6\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#ede9fe\"/><circle cx=\"21\" cy=\"15\" r=\"3\" fill=\"#7c3aed\"/><path d=\"M19 21h4l-6 16h-4z\" fill=\"#7c3aed\"/><rect x=\"27\" y=\"14\" width=\"11\" height=\"3\" rx=\"1.5\" fill=\"#a78bfa\"/><rect x=\"27\" y=\"21\" width=\"11\" height=\"3\" rx=\"1.5\" fill=\"#c4b5fd\"/><rect x=\"27\" y=\"28\" width=\"7\" height=\"3\" rx=\"1.5\" fill=\"#c4b5fd\"/>"
  },
  {
    "title": "Address Fixer",
    "desc": "Perbaiki & pecah alamat jadi kolom",
    "href": "page/Address-Fixer.html",
    "c1": "#f87171",
    "category": "Utilities",
    "lucide": "map-pin",
    "icon": "<path fill=\"#f87171\" d=\"M24 5c-7.7 0-14 6.1-14 13.6 0 10 12.4 24.4 13.4 25.6a.9.9 0 0 0 1.2 0C25.6 43 38 28.6 38 18.6 38 11.1 31.7 5 24 5z\"/><circle cx=\"24\" cy=\"18.5\" r=\"5.5\" fill=\"#fecaca\"/><circle cx=\"24\" cy=\"18.5\" r=\"2.5\" fill=\"#ef4444\"/>"
  },
  {
    "title": "Fix Name",
    "desc": "Match & perbaiki nama",
    "href": "page/Fix-Name.html",
    "c1": "#f472b6",
    "category": "Utilities",
    "lucide": "user-pen",
    "icon": "<rect x=\"20\" y=\"9\" width=\"8\" height=\"24\" rx=\"2\" fill=\"#f472b6\"/><polygon points=\"20,33 28,33 24,39\" fill=\"#db2777\"/>"
  },
  {
    "title": "Username Maker",
    "desc": "Generate username dari nama",
    "href": "page/Username-Maker.html",
    "c1": "#22d3ee",
    "category": "Utilities",
    "lucide": "user",
    "icon": "<rect x=\"8\" y=\"6\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#cffafe\"/><circle cx=\"24\" cy=\"20\" r=\"7\" fill=\"#22d3ee\"/><path fill=\"#0891b2\" d=\"M14 40c0-5.5 4.5-10 10-10s10 4.5 10 10\"/><rect x=\"30\" y=\"12\" width=\"3\" height=\"7\" rx=\"1\" fill=\"#67e8f9\"/><rect x=\"30\" y=\"23\" width=\"3\" height=\"4\" rx=\"1\" fill=\"#67e8f9\"/>"
  },
  {
    "title": "Variable Python",
    "desc": "Analisis variabel dari file .py",
    "href": "page/Variable-Python.html",
    "c1": "#60a5fa",
    "category": "Utilities",
    "lucide": "code",
    "icon": "<rect x=\"8\" y=\"6\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#dbeafe\"/><text x=\"24\" y=\"22\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\" font-family=\"monospace\">py</text><rect x=\"12\" y=\"28\" width=\"10\" height=\"3\" rx=\"1\" fill=\"#3b82f6\"/><rect x=\"12\" y=\"34\" width=\"16\" height=\"3\" rx=\"1\" fill=\"#93c5fd\"/><rect x=\"26\" y=\"28\" width=\"8\" height=\"3\" rx=\"1\" fill=\"#93c5fd\"/>"
  },
  {
    "title": "Date Formatter",
    "desc": "Ubah tanggal ke format custom (dd/mm/yyyy, yyyy/mm/dd)",
    "href": "page/Date-Formatter.html",
    "c1": "#fbbf24",
    "category": "Utilities",
    "lucide": "calendar-days",
    "icon": "<rect x=\"8\" y=\"10\" width=\"32\" height=\"32\" rx=\"4\" fill=\"#fef3c7\"/><path d=\"M8 14a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v5H8z\" fill=\"#f59e0b\"/><rect x=\"14\" y=\"6\" width=\"4\" height=\"8\" rx=\"2\" fill=\"#b45309\"/><rect x=\"30\" y=\"6\" width=\"4\" height=\"8\" rx=\"2\" fill=\"#b45309\"/><rect x=\"13\" y=\"24\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#f59e0b\"/><rect x=\"21\" y=\"24\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#fbbf24\"/><rect x=\"29\" y=\"24\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#f59e0b\"/><rect x=\"13\" y=\"32\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#fbbf24\"/><rect x=\"21\" y=\"32\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#f59e0b\"/><rect x=\"29\" y=\"32\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#fde68a\"/>"
  }
]
};
