// Lazy loader for heavy optional libraries (SheetJS xlsx, Tesseract.js).
// Scripts are injected only when a feature needs them, so pages do not block
// on third-party downloads during initial render.
(function () {
  "use strict";

  const pending = Object.create(null);

  // Inject a script once per URL and reuse the same promise for later calls.
  // Failed loads are removed from the cache so the next attempt can retry.
  function loadScript(src) {
    if (pending[src]) return pending[src];
    pending[src] = new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () {
        script.remove();
        resolve();
      };
      script.onerror = function () {
        delete pending[src];
        script.remove();
        reject(new Error("Gagal memuat " + src));
      };
      document.head.appendChild(script);
    });
    return pending[src];
  }

  function loadGlobal(globalName, sources) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    let index = 0;

    function next() {
      if (index >= sources.length) {
        return Promise.reject(new Error("Library " + globalName + " gagal dimuat"));
      }
      return loadScript(sources[index++]).then(
        function () {
          return window[globalName] ? window[globalName] : next();
        },
        function () {
          return next();
        }
      );
    }

    return next();
  }

  const DEFAULT_XLSX = [
    "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",
    "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
  ];
  const DEFAULT_TESSERACT = [
    "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",
  ];

  window.LazyLibs = {
    loadScript: loadScript,
    xlsx: function (sources) {
      return loadGlobal("XLSX", Array.isArray(sources) && sources.length ? sources : DEFAULT_XLSX);
    },
    tesseract: function (sources) {
      return loadGlobal("Tesseract", Array.isArray(sources) && sources.length ? sources : DEFAULT_TESSERACT);
    },
  };
})();
