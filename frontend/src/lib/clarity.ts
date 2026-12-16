export function initClarity() {
  const projectId = import.meta.env.VITE_CLARITY_PROJECT_ID;

  // Only track the live site, never local development
  if (!import.meta.env.PROD || !projectId) return;

  /* eslint-disable @typescript-eslint/no-explicit-any */
  (function (c: any, l: Document, a: string, r: string, i: string) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = "https://www.clarity.ms/tag/" + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode?.insertBefore(t, y);
  })(window, document, "clarity", "script", projectId);
}