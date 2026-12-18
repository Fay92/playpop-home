// One extra attempt for public game downloads only. Keep browser cache semantics.
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('authorization') || request.signal.aborted) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  const page = request.mode === 'navigate' && url.pathname.startsWith(scope) &&
    /^[a-z0-9-]+\/(?:index\.html)?$/.test(url.pathname.slice(scope.length));
  const asset = /\.(?:webp|svg|js|css|woff2|ttf|mp3|glb(?:\.gz)?|mesh|hdr)$/.test(url.pathname) &&
    (url.pathname.startsWith(scope) || url.pathname.startsWith(new URL('../assets/', self.registration.scope).pathname));
  if (page || asset) event.respondWith(download(request));
});

async function download(request) {
  // Bound the first wait for navigation headers, never a model or audio transfer.
  const controller = request.mode === 'navigate' && typeof AbortSignal.any === 'function'
    ? new AbortController() : null;
  const signal = controller ? AbortSignal.any([request.signal, controller.signal]) : request.signal;
  const timer = controller && setTimeout(() => controller.abort(), 10000);
  let first;
  try {
    first = controller ? await fetch(new Request(request, { signal })) : await fetch(request);
    if (![408, 502, 503, 504].includes(first.status) || first.headers.has('retry-after')) return first;
  } catch (error) {
    if (request.signal.aborted || (error.name === 'AbortError' && !controller?.signal.aborted)) throw error;
  } finally {
    clearTimeout(timer);
  }
  await new Promise(resolve => setTimeout(resolve, 300));
  if (request.signal.aborted) throw request.signal.reason;
  try {
    return await fetch(request);
  } catch (error) {
    if (first) return first;
    throw error;
  }
}
